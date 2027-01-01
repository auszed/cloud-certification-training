# /// script
# requires-python = ">=3.12"
# dependencies = ["sagemaker", "six", "boto3", "scikit-learn", "xgboost", "pandas", "torch", "cfn-lint", "aws-sam-translator", "azure-identity", "azure-storage-blob", "azure-storage-file-datalake", "azure-keyvault-secrets", "azure-keyvault-keys", "azure-cosmos", "azure-monitor-query", "azure-servicebus", "azure-eventhub", "azure-mgmt-resource", "azure-mgmt-storage", "azure-mgmt-compute", "azure-mgmt-network", "azure-mgmt-sql", "azure-mgmt-monitor", "azure-mgmt-authorization", "azure-mgmt-recoveryservicesbackup", "azure-mgmt-cosmosdb", "azure-mgmt-keyvault", "azure-ai-projects", "azure-ai-contentunderstanding", "azure-ai-textanalytics", "azure-ai-contentsafety", "azure-cognitiveservices-speech", "azure-search-documents", "azure-monitor-ingestion", "openai", "agent-framework-core", "agent-framework-orchestrations", "langgraph"]  # sagemaker-core imports six without declaring it
# ///
"""Prove that the right answer of every code drill exists in the current libraries, AWS APIs and templates.

Usage: uv run codecheck.py work/<cert>/code-*.js
       uv run codecheck.py --show sagemaker.train:ModelTrainer      list the current parameters or attributes of a name
       uv run codecheck.py --show api:sagemaker:CreateEndpointConfig list the request members of an operation
       uv run codecheck.py --show cfn:AWS::Lambda::Function         list the properties of a resource type (add (A.B) to go deeper)
       uv run codecheck.py --missing <cert>                         list the API operations that questions name and no drill shows

Databricks drills need their own packages, which don't fit beside the others:
       uv run --no-project --with boto3,cfn-lint,pyspark,pandas,pyarrow,mlflow,scikit-learn,optuna,databricks-sdk python codecheck.py <files>

Each drill has a `verify` list. One entry is one of:
  py:<module>:<Name.attr>            the attribute exists, for example py:sagemaker.train:ModelTrainer.train
  py:<module>:<Callable>(<param>)    the callable takes that parameter, for example py:sklearn.metrics:f1_score(average)
  api:<service>:<Operation>          a boto3/CLI operation exists, for example api:sagemaker:CreateTrainingJob
  api:<service>:<Operation>(<A.B>)   its request has that member, nested through structures and lists
  iam:<service>:<Action>             an IAM action that matches an API operation of the service, or that a saved ref page names
  cfn:<Type>                         a CloudFormation or SAM resource type exists, for example cfn:AWS::S3::Bucket
  cfn:<Type>(<A.B>)                  it has that property, nested through objects and lists (SAM types: top level only)
  doc:<text>                         the exact text is in the saved docs page of one of the drill's refs (run refs.py first)
"""
import importlib
import inspect
import json
import re
import sys
import warnings
from pathlib import Path

import botocore.session
import cfnlint

warnings.filterwarnings("ignore")
SESSION = botocore.session.get_session()
DOCS = Path(__file__).parent / "docs"
OFFLINE = Path(__file__).parents[2] / "data" / "offline"
ENTRY = re.compile(r"^(py|api|iam):([\w.\-]+):([\w.]+)(?:\(([\w.]+)\))?$")
CFN = re.compile(r"^cfn:([\w:]+?)(?:\(([\w.]+)\))?$")
SCHEMAS = Path(cfnlint.__file__).parent / "data" / "schemas"
HASHES = json.loads((SCHEMAS / "providers" / "us-east-1.json").read_text())


def attr(module, path):
    obj = importlib.import_module(module)
    for part in path.split("."):
        try:
            obj = getattr(obj, part)
        except AttributeError:
            obj = inspect.getattr_static(obj, part)  # Azure model fields are descriptors that fail on class access
    return obj


def params(obj):
    """Parameter names of a function or class, including the fields of pydantic models."""
    names = set(getattr(obj, "model_fields", {}))
    for cls in getattr(obj, "__mro__", ()):
        names |= {k for k, v in vars(cls).items() if type(v).__name__ == "_RestField"}  # Azure SDK model fields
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


def cfn_properties(rtype, path=""):
    """Property names of a resource type at A.B, or None when the type or path does not exist."""
    if rtype.startswith("AWS::Serverless::"):
        if path:
            return None
        module = importlib.import_module("samtranslator.internal.schema_source.aws_serverless_" + rtype.split("::")[2].lower())
        return {f.alias or name for name, f in module.Properties.__fields__.items()}
    if rtype not in HASHES:
        return None
    schema = json.loads((SCHEMAS / "resources" / f"{HASHES[rtype]}.json").read_text())

    def resolve(node):
        while "$ref" in node or "items" in node:
            node = schema["definitions"][node["$ref"].split("/")[-1]] if "$ref" in node else node["items"]
        return node

    node = schema
    for part in path.split(".") if path else []:
        props = resolve(node).get("properties", {})
        if part not in props:
            return None
        node = props[part]
    return set(resolve(node).get("properties", {}))


def saved_page(url):
    """Saved Markdown copy of a docs page, named the way refs.py names it."""
    page = url.split("#")[0]
    if "docs.github.com/" in page:
        return DOCS / f"gh_{page.split('docs.github.com/')[1].strip('/').replace('/', '_')}.md"
    if "learn.microsoft.com/en-us/" in page:
        return DOCS / f"az_{page.split('/en-us/')[1].strip('/').replace('/', '_')}.md"
    for site, name in (("docs.databricks.com/aws/en/", "dbx"), ("spark.apache.org/docs/latest/", "spark"), ("mlflow.org/docs/latest/", "mlflow")):
        if site in page:
            return DOCS / f"{name}_{page.split(site)[1].strip('/').replace('/', '_')}.md"
    path = page.split("docs.aws.amazon.com/")[-1].removesuffix(".html") + ".md"
    return DOCS / path.replace("/", "_")


def check_doc(text, refs):
    pages = [saved_page(r) for r in refs]
    saved = [p for p in pages if p.exists()]
    if not saved:
        return "no saved docs page for the refs: run refs.py on the file first"
    return None if any(text in p.read_text(encoding="utf-8").replace("\\_", "_") for p in saved) else "text not in the saved refs pages"


def check(entry, refs=()):
    """None when the entry holds, else the reason it fails."""
    if entry.startswith("doc:"):
        return check_doc(entry[4:], refs)
    if c := CFN.match(entry):
        rtype, path = c.groups()
        if path:
            parent, _, last = path.rpartition(".")
            props = cfn_properties(rtype, parent)
            return None if props and last in props else f"no property {path}"
        return None if cfn_properties(rtype) is not None else f"no resource type {rtype}"
    m = ENTRY.match(entry)
    if not m:
        return "bad verify syntax"
    kind, where, name, param = m.groups()
    if kind == "iam" and check_doc(f"{where}:{name}", refs) is None:
        return None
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
    if c := CFN.match(target):
        rtype, path = c.groups()
        print(f"{target} properties: {', '.join(sorted(cfn_properties(rtype, path or '') or []))}")
        return
    if target.startswith("api:"):
        _, service, op = target.split(":")
        shape = SESSION.get_service_model(service).operation_model(op).input_shape
        print(f"{op} request members: {', '.join(shape.members)}")
        return
    module, name = target.split(":")
    obj = attr(module, name)
    print(f"{target} parameters: {', '.join(sorted(params(obj) - {'self', 'args', 'kwargs'}))}")
    print(f"{target} attributes: {', '.join(n for n in dir(obj) if not n.startswith('_'))}")


def missing(cert):
    """Print the API operations that the exported questions name but no drill verifies and uses in its code (the rule of App.codeIndex)."""
    content = drills(OFFLINE / f"content-{cert}.js")
    plain = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
    verified = set()
    for d in content["codeDrills"]:
        words = {plain(w) for w in re.findall(r"[\w-]+", d["code"].replace("____", d["options"][d["answer"][0]]))}
        entries = [ENTRY.match(v) for v in d["verify"]]
        verified |= {m.group(3) for m in entries if m and m.group(1) != "py" and plain(m.group(3)) in words}
    named = {}
    for q in content["questions"]:
        text = " ".join([q["question"], *q["options"], *q.get("optionNotes", []), q["explanation"]])
        for word in set(re.findall(r"\b[A-Z][a-z]+(?:[A-Z]\w*)\b|\b[A-Z][a-z]+(?=`? (?:API|operation|call)\b)", text)) - verified:
            named.setdefault(word, []).append(q["id"])
    services = {}
    for service in SESSION.get_available_services():
        for op in named.keys() & set(SESSION.get_service_model(service).operation_names):
            services.setdefault(op, []).append(service)
    for op in sorted(services):
        print(f"{op} ({', '.join(services[op][:6])}): {' '.join(named[op])}")
    print(f"{len(services)} operations without code")


def main():
    if sys.argv[1] == "--show":
        return show(sys.argv[2])
    if sys.argv[1] == "--missing":
        return missing(sys.argv[2])
    failed = total = 0
    for path in sys.argv[1:]:
        for d in drills(path):
            total += 1
            if not d.get("verify"):
                failed += 1
                print(f"{d['id']}: no verify entries")
            for entry in d.get("verify", []):
                reason = check(entry, d.get("refs", []))
                if reason:
                    failed += 1
                    print(f"{d['id']}: {entry} -> {reason}")
    print(f"{total} drills, {failed} failed checks")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
