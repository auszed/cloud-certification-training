# /// script
# requires-python = ">=3.12"
# dependencies = ["sagemaker", "six", "boto3", "scikit-learn", "xgboost", "pandas", "torch"]  # sagemaker-core imports six without declaring it
# ///
"""Prove that the right answer of every code drill exists in the current libraries and AWS APIs.

Usage: uv run codecheck.py work/<cert>/code-*.js
       uv run codecheck.py --show sagemaker.train:ModelTrainer      list the current parameters or attributes of a name
       uv run codecheck.py --show api:sagemaker:CreateEndpointConfig list the request members of an operation

Each drill has a `verify` list. One entry is one of:
  py:<module>:<Name.attr>            the attribute exists, for example py:sagemaker.train:ModelTrainer.train
  py:<module>:<Callable>(<param>)    the callable takes that parameter, for example py:sklearn.metrics:f1_score(average)
  api:<service>:<Operation>          a boto3/CLI operation exists, for example api:sagemaker:CreateTrainingJob
  api:<service>:<Operation>(<A.B>)   its request has that member, nested through structures and lists
  iam:<service>:<Action>             an IAM action that matches an API operation of the service
"""
import importlib
import inspect
import json
import re
import sys
import warnings
from pathlib import Path

import botocore.session

warnings.filterwarnings("ignore")
SESSION = botocore.session.get_session()
ENTRY = re.compile(r"^(py|api|iam):([\w.\-]+):([\w.]+)(?:\(([\w.]+)\))?$")


def attr(module, path):
    obj = importlib.import_module(module)
    for part in path.split("."):
        obj = getattr(obj, part)
    return obj


def params(obj):
    """Parameter names of a function or class, including the fields of pydantic models."""
    names = set(getattr(obj, "model_fields", {}))
    try:
        names |= set(inspect.signature(obj).parameters)
    except (TypeError, ValueError):
        pass
    return names


def member(shape, path):
    """Walk a botocore input shape along A.B.C, stepping into list members."""
    for part in path.split("."):
        while shape.type_name == "list":
            shape = shape.member
        if shape.type_name != "structure" or part not in shape.members:
            return False
        shape = shape.members[part]
    return True


def check(entry):
    """None when the entry holds, else the reason it fails."""
    m = ENTRY.match(entry)
    if not m:
        return "bad verify syntax"
    kind, where, name, param = m.groups()
    try:
        if kind == "py":
            obj = attr(where, name)
            return None if not param or param in params(obj) else f"no parameter {param}"
        model = SESSION.get_service_model(where)
        if name not in model.operation_names:
            return f"no operation {name}"
        if param and not member(model.operation_model(name).input_shape, param):
            return f"no request member {param}"
        return None
    except Exception as e:  # an import or lookup that fails is the finding itself
        return f"{type(e).__name__}: {str(e).splitlines()[0]}"


def drills(path):
    text = Path(path).read_text(encoding="utf-8")
    return json.loads(text[text.index("(") + 1:text.rindex(")")])


def show(target):
    """Print what a name offers today, so drills are written against the current API."""
    if target.startswith("api:"):
        _, service, op = target.split(":")
        shape = SESSION.get_service_model(service).operation_model(op).input_shape
        print(f"{op} request members: {', '.join(shape.members)}")
        return
    module, name = target.split(":")
    obj = attr(module, name)
    print(f"{target} parameters: {', '.join(sorted(params(obj) - {'self', 'args', 'kwargs'}))}")
    print(f"{target} attributes: {', '.join(n for n in dir(obj) if not n.startswith('_'))}")


def main():
    if sys.argv[1] == "--show":
        return show(sys.argv[2])
    failed = total = 0
    for path in sys.argv[1:]:
        for d in drills(path):
            total += 1
            if not d.get("verify"):
                failed += 1
                print(f"{d['id']}: no verify entries")
            for entry in d.get("verify", []):
                reason = check(entry)
                if reason:
                    failed += 1
                    print(f"{d['id']}: {entry} -> {reason}")
    print(f"{total} drills, {failed} failed checks")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
