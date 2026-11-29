addQuestions([
 {
  "id": "clf-q-2.3.1-01",
  "skill": "2.3.1",
  "type": "single",
  "question": "A developer has hard-coded a database password in the application code. Which service stores the password securely and can rotate it automatically?",
  "options": [
   "AWS Secrets Manager",
   "AWS Artifact",
   "Amazon Macie",
   "AWS Certificate Manager (ACM)"
  ],
  "answer": [
   0
  ],
  "hint": "The service is named after what it protects.",
  "explanation": "AWS Secrets Manager manages, retrieves and rotates secrets such as database credentials and API keys, so applications no longer need hard-coded credentials. It supports automatic rotation schedules.",
  "optionNotes": [
   "Correct: Secrets Manager stores and rotates secrets.",
   "Wrong: Artifact provides AWS compliance reports.",
   "Wrong: Macie finds sensitive data in S3; it does not store secrets.",
   "Wrong: ACM manages SSL/TLS certificates."
  ],
  "refs": [
   "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
  ],
  "visual": {
   "use": "credentials",
   "map": [
    "secrets",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.3.1-02",
  "skill": "2.3.1",
  "type": "single",
  "question": "Which AWS Systems Manager capability stores configuration values such as AMI IDs, license keys and other named parameters in one central place?",
  "options": [
   "Session Manager",
   "Run Command",
   "Parameter Store",
   "Patch Manager"
  ],
  "answer": [
   2
  ],
  "hint": "It stores named values called parameters.",
  "explanation": "Parameter Store is a central store for configuration data called parameters, such as text, AMI IDs or license keys, so applications do not hard-code them.",
  "optionNotes": [
   "Wrong: Session Manager opens shell sessions to instances.",
   "Wrong: Run Command runs commands on instances.",
   "Correct: Parameter Store keeps named configuration values.",
   "Wrong: Patch Manager applies patches."
  ],
  "refs": [
   "https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html"
  ],
  "visual": {
   "use": "credentials",
   "map": [
    null,
    null,
    "params",
    null
   ]
  }
 },
 {
  "id": "clf-q-2.3.1-03",
  "skill": "2.3.1",
  "type": "single",
  "question": "An administrator wants every IAM user password to be at least 14 characters long and to include numbers and symbols. What should the administrator configure?",
  "options": [
   "An AWS WAF rule on the sign-in page of the console",
   "A custom password policy for the account's IAM users",
   "A Service control policy that rejects every short password at sign-in",
   "A new access key for each IAM user in the account"
  ],
  "answer": [
   1
  ],
  "hint": "IAM has an account-wide setting for password rules.",
  "explanation": "An account password policy sets complexity rules and rotation periods for IAM user passwords. Without one, the default AWS password policy applies.",
  "optionNotes": [
   "Wrong: WAF filters web requests to your apps, not IAM sign-in.",
   "Correct: a custom password policy sets length and complexity.",
   "Wrong: SCPs limit permissions; they do not set password rules.",
   "Wrong: access keys are for programmatic access, not passwords."
  ],
  "refs": [
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_passwords_account-policy.html"
  ],
  "visual": {
   "use": "credentials",
   "map": [
    null,
    "pwpolicy",
    null,
    "keys"
   ]
  }
 },
 {
  "id": "clf-q-2.3.1-04",
  "skill": "2.3.1",
  "type": "single",
  "question": "Which statement about IAM access keys matches AWS best practice?",
  "options": [
   "Share one access key among the team so that it is easier to rotate.",
   "Use temporary credentials, such as IAM roles, instead of long-term access keys where possible.",
   "Create access keys for the root user so that scripts can run with full rights.",
   "Store access keys in the application's source code repository."
  ],
  "answer": [
   1
  ],
  "hint": "AWS prefers credentials that expire on their own.",
  "explanation": "Access keys are long-term credentials. AWS recommends temporary credentials, such as IAM roles, instead of access keys, and never creating access keys for the root user.",
  "optionNotes": [
   "Wrong: shared keys cannot be traced to one person.",
   "Correct: temporary credentials are the best practice.",
   "Wrong: root access keys should not be created.",
   "Wrong: keys in code can be exposed."
  ],
  "refs": [
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html",
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  ],
  "visual": {
   "use": "access-methods",
   "map": [
    null,
    "crossaccount",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.3.2-01",
  "skill": "2.3.2",
  "type": "single",
  "question": "A company wants users to give a code from an authenticator app, or use a security key, in addition to their password when they sign in. What should it enable?",
  "options": [
   "Multi-factor authentication (MFA)",
   "A Service control policy (SCP)",
   "AWS Shield Advanced",
   "An IAM credential report"
  ],
  "answer": [
   0
  ],
  "hint": "Two factors: something you know and something you have.",
  "explanation": "MFA adds a second factor, such as a code from an authenticator app or a FIDO security key, on top of the password.",
  "optionNotes": [
   "Correct: MFA asks for a second factor.",
   "Wrong: an SCP sets permission limits.",
   "Wrong: Shield protects against DDoS.",
   "Wrong: a credential report lists credential status."
  ],
  "refs": [
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html",
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html"
  ],
  "visual": {
   "use": "access-methods",
   "map": [
    "mfa",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.3.2-02",
  "skill": "2.3.2",
  "type": "single",
  "question": "A company with 30 AWS accounts in AWS Organizations wants its staff to sign in once and reach the accounts and applications they are allowed to use. Which service fits best?",
  "options": [
   "Amazon Cognito",
   "AWS IAM Identity Center",
   "AWS Secrets Manager",
   "IAM users created in each account"
  ],
  "answer": [
   1
  ],
  "hint": "Workforce access to many accounts from one place.",
  "explanation": "IAM Identity Center connects workforce users to AWS accounts and applications. It can connect an existing identity provider or manage users directly, and works across accounts in AWS Organizations.",
  "optionNotes": [
   "Wrong: Cognito is for users of your own web and mobile apps.",
   "Correct: Identity Center gives workforce access to many accounts.",
   "Wrong: Secrets Manager stores secrets.",
   "Wrong: users in each account mean many logins to manage."
  ],
  "refs": [
   "https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html",
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers.html"
  ],
  "visual": {
   "use": "access-methods",
   "map": [
    null,
    "identitycenter",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.3.2-03",
  "skill": "2.3.2",
  "type": "single",
  "question": "Auditors in a security account need read-only access to logs in a production account without getting a separate IAM user there. What should the company use?",
  "options": [
   "Share the production account's root user password with the auditors.",
   "Copy the logs to a public Amazon S3 bucket that anyone can read.",
   "An IAM role in the production account that the auditors can assume.",
   "Create one access key in production and email it to all the auditors."
  ],
  "answer": [
   2
  ],
  "hint": "Delegate access across accounts.",
  "explanation": "A cross-account IAM role lets users in one account assume a role in another account and get temporary credentials, so you do not create users in every account.",
  "optionNotes": [
   "Wrong: the root password must never be shared.",
   "Wrong: public buckets expose the logs to everyone.",
   "Correct: a cross-account role delegates access with temporary credentials.",
   "Wrong: shared long-term keys are a risk."
  ],
  "refs": [
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_cross-account-with-roles.html"
  ],
  "visual": {
   "use": "access-methods",
   "map": [
    null,
    null,
    null,
    "crossaccount"
   ]
  }
 },
 {
  "id": "clf-q-2.3.2-04",
  "skill": "2.3.2",
  "type": "multi",
  "question": "Which TWO are authentication methods that AWS supports for people who sign in to AWS? (Select TWO.)",
  "options": [
   "Multi-factor authentication with a FIDO security key",
   "Signing in through IAM Identity Center with the company's identity provider",
   "Signing in with an Amazon S3 bucket policy",
   "Signing in with a security group rule",
   "Signing in with a VPC route table"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Bucket policies, security groups and route tables control resources, not sign-in.",
  "explanation": "People can authenticate with MFA, including FIDO security keys, and through IAM Identity Center connected to an identity provider. Bucket policies, security groups and route tables control access to resources or traffic.",
  "optionNotes": [
   "Correct: MFA with a security key is supported.",
   "Correct: Identity Center supports external identity providers.",
   "Wrong: a bucket policy controls access to a bucket.",
   "Wrong: a security group filters network traffic.",
   "Wrong: a route table directs network traffic."
  ],
  "refs": [
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html",
   "https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html"
  ],
  "visual": {
   "use": "access-methods",
   "map": [
    "mfa",
    "identitycenter",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.3.3-01",
  "skill": "2.3.3",
  "type": "single",
  "question": "Ten developers need the same permissions. What is the simplest way to manage this in IAM?",
  "options": [
   "Attach the same policy to each of the ten users one at a time.",
   "Put the developers in a user group and attach the policy to the group.",
   "Let all ten developers sign in with one shared IAM user.",
   "Give each developer the root user's credentials."
  ],
  "answer": [
   1
  ],
  "hint": "Groups give permissions to many users at once.",
  "explanation": "A user group is a collection of IAM users. Policies attached to the group apply to every user in it, which makes permissions easier to manage.",
  "optionNotes": [
   "Wrong: this works but is harder to manage.",
   "Correct: a group gives all members the same policy.",
   "Wrong: shared users cannot be traced to a person.",
   "Wrong: root credentials must not be shared."
  ],
  "refs": [
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_groups.html"
  ],
  "visual": {
   "use": "iam-identities",
   "map": [
    "user",
    "group",
    "user",
    null
   ]
  }
 },
 {
  "id": "clf-q-2.3.3-02",
  "skill": "2.3.3",
  "type": "single",
  "question": "Which statement describes the principle of least privilege?",
  "options": [
   "Give every user administrator access so they are never blocked.",
   "Grant only the permissions that are needed to perform a task.",
   "Give new users full access and remove permissions after one year.",
   "Grant permissions only to the root user and share it with the team."
  ],
  "answer": [
   1
  ],
  "hint": "Least: no more than needed.",
  "explanation": "Least privilege means granting only the permissions required to do a task, which limits the damage from mistakes or stolen credentials.",
  "optionNotes": [
   "Wrong: admin for all is the opposite.",
   "Correct: this is least privilege.",
   "Wrong: starting with full access is the opposite.",
   "Wrong: the root user should not be shared."
  ],
  "refs": [
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  ],
  "visual": {
   "use": "iam-identities",
   "map": [
    null,
    "policy",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.3.3-03",
  "skill": "2.3.3",
  "type": "single",
  "question": "Which type of IAM policy is created and maintained by AWS, cannot be edited by the customer, and can be attached to many identities?",
  "options": [
   "AWS managed policy",
   "Customer managed policy",
   "Inline policy",
   "Bucket policy"
  ],
  "answer": [
   0
  ],
  "hint": "Who maintains it?",
  "explanation": "AWS managed policies are standalone policies created and administered by AWS. You cannot change them. Customer managed policies are created and edited by you; inline policies belong to a single identity.",
  "optionNotes": [
   "Correct: AWS creates and maintains it.",
   "Wrong: you create and edit customer managed policies.",
   "Wrong: inline policies are tied to one identity.",
   "Wrong: a bucket policy is attached to a bucket, not an identity."
  ],
  "refs": [
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_managed-vs-inline.html"
  ],
  "visual": {
   "use": "iam-identities",
   "map": [
    null,
    null,
    null,
    "policy"
   ]
  }
 },
 {
  "id": "clf-q-2.3.3-04",
  "skill": "2.3.3",
  "type": "multi",
  "question": "Which TWO statements about IAM user groups are true? (Select TWO.)",
  "options": [
   "A user can belong to more than one user group.",
   "User groups cannot contain other user groups.",
   "Every new user is added automatically to a default group.",
   "A user group can be named as the principal in a bucket policy.",
   "A user group has its own password."
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Check what IAM says groups can and cannot do.",
  "explanation": "A user group can contain many users, and a user can be in several groups. Groups cannot be nested, there is no default group, a group cannot be a principal in a resource policy, and groups do not have credentials.",
  "optionNotes": [
   "Correct: a user can be in several groups.",
   "Correct: groups contain only users.",
   "Wrong: there is no default group.",
   "Wrong: groups relate to permissions, not principals.",
   "Wrong: groups have no credentials."
  ],
  "refs": [
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_groups.html"
  ],
  "visual": {
   "use": "iam-identities",
   "map": [
    "group",
    "group",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.3.4-01",
  "skill": "2.3.4",
  "type": "single",
  "question": "Which task requires the root user of an AWS account?",
  "options": [
   "Launching an Amazon EC2 instance",
   "Creating an IAM user group for the developers",
   "Activating IAM access to the Billing and Cost Management console",
   "Creating an Amazon S3 bucket in a new Region"
  ],
  "answer": [
   2
  ],
  "hint": "Three of these can be done by any user with the right permissions.",
  "explanation": "Activating IAM access to the Billing and Cost Management console is a root-user task. Launching instances, creating groups and creating buckets can be done by IAM identities with permissions.",
  "optionNotes": [
   "Wrong: IAM identities with permissions can do this.",
   "Wrong: IAM identities with permissions can do this.",
   "Correct: this needs the root user.",
   "Wrong: IAM identities with permissions can do this."
  ],
  "refs": [
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html"
  ],
  "visual": {
   "use": "root-user",
   "map": [
    null,
    null,
    "only",
    null
   ]
  }
 },
 {
  "id": "clf-q-2.3.4-02",
  "skill": "2.3.4",
  "type": "single",
  "question": "The only IAM administrator in an account removed their own permissions by mistake. How can access be restored?",
  "options": [
   "Open a ticket so that AWS Support grants the IAM administrator permissions again.",
   "Sign in as the root user and edit the policies to restore the permissions.",
   "Wait 24 hours; IAM restores removed permissions automatically after a day.",
   "Create a new AWS account and move all the resources into it."
  ],
  "answer": [
   1
  ],
  "hint": "Which identity always has full access to the account?",
  "explanation": "If the only administrator revokes their own permissions, you can sign in as the root user to edit policies and restore them.",
  "optionNotes": [
   "Wrong: AWS Support does not edit your IAM policies.",
   "Correct: the root user can restore the permissions.",
   "Wrong: IAM does not restore permissions on its own.",
   "Wrong: a new account is not needed."
  ],
  "refs": [
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html"
  ],
  "visual": {
   "use": "root-user",
   "map": [
    null,
    "only",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.3.4-03",
  "skill": "2.3.4",
  "type": "multi",
  "question": "Which TWO tasks can be done only by the root user? (Select TWO.)",
  "options": [
   "Registering as a seller in the Reserved Instance Marketplace",
   "Configuring an Amazon S3 bucket to use MFA delete",
   "Creating an IAM role for an EC2 instance",
   "Turning on AWS CloudTrail for the account",
   "Attaching an AWS managed policy to a group"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Two involve billing or protection features that AWS keeps for the root user.",
  "explanation": "Registering as a Reserved Instance Marketplace seller and configuring S3 MFA delete need root user credentials. Roles, CloudTrail and policy attachments can be managed by IAM identities.",
  "optionNotes": [
   "Correct: root user only.",
   "Correct: root user only.",
   "Wrong: IAM identities can create roles.",
   "Wrong: IAM identities can configure CloudTrail.",
   "Wrong: IAM identities can attach policies."
  ],
  "refs": [
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html"
  ],
  "visual": {
   "use": "root-user",
   "map": [
    "only",
    "only",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.3.4-04",
  "skill": "2.3.4",
  "type": "single",
  "question": "A standalone AWS account, not part of AWS Organizations, must be closed. Who can close it?",
  "options": [
   "Any IAM user with read-only access",
   "The root user",
   "AWS Support, on the request of any employee",
   "Any user of an AWS Marketplace product"
  ],
  "answer": [
   1
  ],
  "hint": "Account-level actions on a standalone account.",
  "explanation": "Standalone accounts that are not part of AWS Organizations need root user credentials to close the account.",
  "optionNotes": [
   "Wrong: read-only users cannot close accounts.",
   "Correct: the root user closes a standalone account.",
   "Wrong: AWS Support does not close accounts for any employee.",
   "Wrong: Marketplace products have no such right."
  ],
  "refs": [
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html"
  ],
  "visual": {
   "use": "root-user",
   "map": [
    null,
    "only",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.3.5-01",
  "skill": "2.3.5",
  "type": "single",
  "question": "Which is a recommended way to protect the AWS account root user?",
  "options": [
   "Turn on MFA for the root user.",
   "Create access keys for the root user and store them in a script.",
   "Use the root user for all daily administration tasks.",
   "Share the root password with the whole IT team for emergencies."
  ],
  "answer": [
   0
  ],
  "hint": "Three of these increase the risk.",
  "explanation": "AWS recommends securing root user sign-in with MFA, a strong password, no access keys and not using the root user for daily tasks.",
  "optionNotes": [
   "Correct: MFA protects root sign-in.",
   "Wrong: AWS says not to create root access keys.",
   "Wrong: daily work should use other identities.",
   "Wrong: sharing the password increases risk."
  ],
  "refs": [
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html"
  ],
  "visual": {
   "use": "root-user",
   "map": [
    "protect",
    "avoid",
    "avoid",
    null
   ]
  }
 },
 {
  "id": "clf-q-2.3.5-02",
  "skill": "2.3.5",
  "type": "multi",
  "question": "Which TWO practices help protect the root user? (Select TWO.)",
  "options": [
   "Use a strong root user password",
   "Use a group email address for the root user",
   "Create root user access keys for automation",
   "Sign in as the root user every day to check the account",
   "Turn off MFA so the root user cannot be locked out"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "AWS's root best practices list several protections.",
  "explanation": "AWS root best practices include a strong password, MFA, a group email address, restricted recovery mechanisms and monitoring. Root access keys, daily root use and turning off MFA all increase risk.",
  "optionNotes": [
   "Correct: a strong password helps.",
   "Correct: a group email keeps access with the company.",
   "Wrong: root access keys should not be created.",
   "Wrong: daily use increases exposure.",
   "Wrong: MFA should stay on."
  ],
  "refs": [
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html"
  ],
  "visual": {
   "use": "root-user",
   "map": [
    "protect",
    "protect",
    "avoid",
    "avoid",
    null
   ]
  }
 },
 {
  "id": "clf-q-2.3.5-03",
  "skill": "2.3.5",
  "type": "single",
  "question": "A new account owner wants to stop using the root user for everyday work. What should they do first?",
  "options": [
   "Delete the root user so that nobody can sign in as root.",
   "Set up an administrative user, for example in IAM Identity Center, for daily tasks.",
   "Give the root password to AWS Support for safekeeping.",
   "Disable the AWS Management Console for every user."
  ],
  "answer": [
   1
  ],
  "hint": "Daily work needs another identity.",
  "explanation": "AWS recommends configuring an administrative user, for example in IAM Identity Center, for daily tasks, and keeping the root user for the tasks that need it.",
  "optionNotes": [
   "Wrong: the root user cannot simply be deleted from a standalone account.",
   "Correct: an admin user handles daily tasks.",
   "Wrong: AWS Support does not hold passwords.",
   "Wrong: users still need the console."
  ],
  "refs": [
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html",
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html"
  ],
  "visual": {
   "use": "root-user",
   "map": [
    null,
    "protect",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.3.5-04",
  "skill": "2.3.5",
  "type": "single",
  "question": "Which type of MFA device can protect the root user sign-in?",
  "options": [
   "A FIDO certified hardware security key",
   "A second password written on the account's billing statement",
   "An IAM policy attached to the root user to require a second sign-in",
   "A security group rule that allows only the owner's IP address"
  ],
  "answer": [
   0
  ],
  "hint": "AWS names three kinds of MFA devices for the root user.",
  "explanation": "The root user can use a FIDO security key, a hardware TOTP device or a virtual authenticator app as MFA.",
  "optionNotes": [
   "Correct: FIDO security keys are supported.",
   "Wrong: a written password is not MFA.",
   "Wrong: IAM policies cannot be attached to the root user.",
   "Wrong: security groups filter traffic to resources, not console sign-in."
  ],
  "refs": [
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html"
  ],
  "visual": {
   "use": "access-methods",
   "map": [
    "mfa",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.3.6-01",
  "skill": "2.3.6",
  "type": "single",
  "question": "Employees should sign in to AWS with the user names and passwords they already have in the company directory. Which approach is this?",
  "options": [
   "Federation with an identity provider",
   "Creating IAM users with the same names",
   "Sharing the root user",
   "Creating access keys for each employee"
  ],
  "answer": [
   0
  ],
  "hint": "Identities managed outside AWS.",
  "explanation": "With federation, user identities are managed in an external identity provider, and those users get access to AWS without separate IAM users. AWS recommends federation for human users.",
  "optionNotes": [
   "Correct: federation reuses the directory identities.",
   "Wrong: separate IAM users duplicate identities.",
   "Wrong: the root user must not be shared.",
   "Wrong: access keys are long-term credentials."
  ],
  "refs": [
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers.html",
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  ],
  "visual": {
   "use": "access-methods",
   "map": [
    null,
    null,
    "federation",
    null
   ]
  }
 },
 {
  "id": "clf-q-2.3.6-02",
  "skill": "2.3.6",
  "type": "single",
  "question": "Which standards can an external identity provider use to federate users into a single AWS account with IAM?",
  "options": [
   "SAML 2.0 or OpenID Connect (OIDC)",
   "SMTP or IMAP",
   "FTP or SFTP",
   "DNS or DHCP"
  ],
  "answer": [
   0
  ],
  "hint": "Identity standards, not mail or network protocols.",
  "explanation": "IAM federation works with identity providers that use SAML 2.0 or OpenID Connect (OIDC).",
  "optionNotes": [
   "Correct: SAML 2.0 and OIDC are identity standards IAM supports.",
   "Wrong: these are mail protocols.",
   "Wrong: these are file transfer protocols.",
   "Wrong: these are network services."
  ],
  "refs": [
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers.html"
  ],
  "visual": {
   "use": "access-methods",
   "map": [
    "federation",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.3.6-03",
  "skill": "2.3.6",
  "type": "single",
  "question": "A company builds a mobile app and needs sign-up and sign-in for millions of its customers. Which AWS service is designed for this?",
  "options": [
   "AWS IAM Identity Center",
   "Amazon Cognito",
   "IAM users",
   "AWS Directory Service"
  ],
  "answer": [
   1
  ],
  "hint": "Customers of your own app, not your staff.",
  "explanation": "Amazon Cognito provides identity for users of your web and mobile apps. IAM Identity Center is for workforce users who need AWS accounts and business applications.",
  "optionNotes": [
   "Wrong: Identity Center is for the workforce.",
   "Correct: Cognito is for app users.",
   "Wrong: IAM users are not meant for app customers.",
   "Wrong: Directory Service is for managed Active Directory."
  ],
  "refs": [
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers.html"
  ],
  "visual": {
   "use": "access-methods",
   "map": [
    "identitycenter",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.3.6-04",
  "skill": "2.3.6",
  "type": "single",
  "question": "Why does AWS recommend federation instead of IAM users for human users?",
  "options": [
   "Federated users get temporary credentials and are managed in one identity provider.",
   "Federated users have no permissions limits and can do anything in the account.",
   "IAM users cannot sign in to the console.",
   "Federation removes the need for any permissions policy."
  ],
  "answer": [
   0
  ],
  "hint": "Think about temporary credentials and central management.",
  "explanation": "With federation, people use temporary credentials and identities stay in one identity provider, so there are no long-term IAM user credentials to manage.",
  "optionNotes": [
   "Correct: temporary credentials and central identities.",
   "Wrong: federated access is still limited by permissions.",
   "Wrong: IAM users can sign in to the console.",
   "Wrong: permissions are still needed."
  ],
  "refs": [
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html",
   "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers.html"
  ],
  "visual": {
   "use": "access-methods",
   "map": [
    "federation",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.4.1-01",
  "skill": "2.4.1",
  "type": "single",
  "question": "A website keeps receiving SQL injection attempts in HTTP requests. Which service can filter these requests with rules?",
  "options": [
   "AWS WAF",
   "AWS Shield",
   "Amazon Inspector",
   "AWS Config"
  ],
  "answer": [
   0
  ],
  "hint": "A web application firewall.",
  "explanation": "AWS WAF is a web application firewall that monitors HTTP(S) requests to protected resources and can block them with rules, for example against SQL injection.",
  "optionNotes": [
   "Correct: WAF filters web requests.",
   "Wrong: Shield protects against DDoS.",
   "Wrong: Inspector scans workloads for vulnerabilities.",
   "Wrong: Config records configurations."
  ],
  "refs": [
   "https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html"
  ],
  "visual": {
   "use": "security-services",
   "map": [
    "waf",
    "shield",
    "inspector",
    null
   ]
  }
 },
 {
  "id": "clf-q-2.4.1-02",
  "skill": "2.4.1",
  "type": "single",
  "question": "A security team must apply the same AWS WAF rules and security group policies across 40 accounts in AWS Organizations. Which service manages this centrally?",
  "options": [
   "AWS Firewall Manager",
   "Amazon GuardDuty",
   "AWS Artifact",
   "Amazon Detective"
  ],
  "answer": [
   0
  ],
  "hint": "Central firewall administration across accounts.",
  "explanation": "AWS Firewall Manager simplifies administration of protections such as AWS WAF, Shield Advanced, security groups, network ACLs and Network Firewall across multiple accounts.",
  "optionNotes": [
   "Correct: Firewall Manager applies protections centrally.",
   "Wrong: GuardDuty detects threats.",
   "Wrong: Artifact provides compliance reports.",
   "Wrong: Detective investigates security findings."
  ],
  "refs": [
   "https://docs.aws.amazon.com/waf/latest/developerguide/fms-chapter.html"
  ],
  "visual": {
   "use": "security-services",
   "map": [
    null,
    "guardduty",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.4.1-03",
  "skill": "2.4.1",
  "type": "single",
  "question": "Which service would alert a team that EC2 instances are communicating with a known cryptomining domain?",
  "options": [
   "AWS WAF",
   "Amazon GuardDuty",
   "AWS Firewall Manager",
   "AWS Certificate Manager (ACM)"
  ],
  "answer": [
   1
  ],
  "hint": "Threat detection.",
  "explanation": "Amazon GuardDuty uses threat intelligence feeds, such as malicious domains, and ML to detect issues like unauthorized cryptomining.",
  "optionNotes": [
   "Wrong: WAF filters web requests to your app.",
   "Correct: GuardDuty detects threats such as cryptomining.",
   "Wrong: Firewall Manager administers firewall rules.",
   "Wrong: ACM manages certificates."
  ],
  "refs": [
   "https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html"
  ],
  "visual": {
   "use": "security-services",
   "map": [
    "waf",
    "guardduty",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.4.1-04",
  "skill": "2.4.1",
  "type": "multi",
  "question": "Which TWO services help protect a public web application at its front door? (Select TWO.)",
  "options": [
   "AWS Shield",
   "AWS WAF",
   "AWS Artifact",
   "AWS License Manager",
   "AWS Budgets"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "One stops floods; the other filters requests.",
  "explanation": "AWS Shield protects against DDoS attacks, and AWS WAF filters malicious web requests. Artifact, License Manager and Budgets do not protect traffic.",
  "optionNotes": [
   "Correct: Shield protects against DDoS.",
   "Correct: WAF filters requests.",
   "Wrong: Artifact provides reports.",
   "Wrong: License Manager tracks licenses.",
   "Wrong: Budgets tracks spending."
  ],
  "refs": [
   "https://docs.aws.amazon.com/waf/latest/developerguide/shield-chapter.html",
   "https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html"
  ],
  "visual": {
   "use": "security-services",
   "map": [
    "shield",
    "waf",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.4.2-01",
  "skill": "2.4.2",
  "type": "single",
  "question": "A company wants to use the same third-party firewall product it runs on premises, deployed in its AWS account. Where can it find and buy this product?",
  "options": [
   "AWS Marketplace",
   "AWS Artifact",
   "AWS Trusted Advisor",
   "AWS Security Hub"
  ],
  "answer": [
   0
  ],
  "hint": "A catalog of third-party software.",
  "explanation": "AWS Marketplace is a curated catalog to find, buy, deploy and manage third-party software, including security products.",
  "optionNotes": [
   "Correct: Marketplace lists third-party software.",
   "Wrong: Artifact provides AWS compliance reports.",
   "Wrong: Trusted Advisor checks your account.",
   "Wrong: Security Hub collects findings."
  ],
  "refs": [
   "https://docs.aws.amazon.com/marketplace/latest/buyerguide/what-is-marketplace.html"
  ],
  "visual": {
   "use": "security-info",
   "map": [
    "marketplace",
    null,
    "ta",
    null
   ]
  }
 },
 {
  "id": "clf-q-2.4.2-02",
  "skill": "2.4.2",
  "type": "single",
  "question": "Which statement about AWS Marketplace is true?",
  "options": [
   "It only sells AWS's own services, not third-party products.",
   "It offers third-party software, including security tools, as AMIs, SaaS and other formats.",
   "It is only available to AWS Partners, not to normal customers.",
   "It replaces the need for the shared responsibility model."
  ],
  "answer": [
   1
  ],
  "hint": "Who sells there, and in which formats?",
  "explanation": "AWS Marketplace offers third-party software, data and services in formats such as AMIs and SaaS. Anyone with an AWS account can buy from it.",
  "optionNotes": [
   "Wrong: it lists third-party products.",
   "Correct: this describes Marketplace.",
   "Wrong: any account can buy.",
   "Wrong: shared responsibility still applies."
  ],
  "refs": [
   "https://docs.aws.amazon.com/marketplace/latest/buyerguide/what-is-marketplace.html"
  ],
  "visual": {
   "use": "security-info",
   "map": [
    null,
    "marketplace",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.4.2-03",
  "skill": "2.4.2",
  "type": "single",
  "question": "Which pricing options can AWS Marketplace products offer?",
  "options": [
   "Free trials, hourly, monthly, annual or multi-year pricing, depending on the product.",
   "Only one upfront payment for a perpetual license, with no other choice.",
   "Only free products, because AWS covers the vendors' costs.",
   "Only a fixed charge per Region, the same for every product."
  ],
  "answer": [
   0
  ],
  "hint": "The catalog supports several ways to pay.",
  "explanation": "Marketplace products can offer flexible pricing such as free trials, hourly, monthly, annual and multi-year options.",
  "optionNotes": [
   "Correct: Marketplace supports flexible pricing.",
   "Wrong: there are more options.",
   "Wrong: most products are paid.",
   "Wrong: pricing depends on the product."
  ],
  "refs": [
   "https://docs.aws.amazon.com/marketplace/latest/buyerguide/what-is-marketplace.html"
  ],
  "visual": {
   "use": "security-info",
   "map": [
    "marketplace",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.4.2-04",
  "skill": "2.4.2",
  "type": "single",
  "question": "A team buys a security product from AWS Marketplace. Which part of the shared responsibility model still applies to the team?",
  "options": [
   "Configuring the product correctly for its workload.",
   "Patching the AWS data center hardware that runs the product.",
   "Writing the product's source code for the vendor.",
   "Providing physical security for the vendor's offices."
  ],
  "answer": [
   0
  ],
  "hint": "Buying a tool does not hand over its configuration.",
  "explanation": "The customer still configures and uses the product in its own environment. AWS runs the infrastructure; the vendor builds the product.",
  "optionNotes": [
   "Correct: configuration stays with the customer.",
   "Wrong: hardware is AWS's.",
   "Wrong: the vendor writes its code.",
   "Wrong: vendor offices are not the customer's job."
  ],
  "refs": [
   "https://docs.aws.amazon.com/marketplace/latest/buyerguide/what-is-marketplace.html",
   "https://aws.amazon.com/security/"
  ],
  "visual": {
   "use": "shared-responsibility",
   "map": [
    "customer",
    "aws",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.4.3-01",
  "skill": "2.4.3",
  "type": "single",
  "question": "A new administrator wants articles about new AWS security features and best practices, written by AWS. Where should they look?",
  "options": [
   "AWS Security Blog",
   "AWS Pricing Calculator",
   "AWS Health Dashboard",
   "AWS Marketplace"
  ],
  "answer": [
   0
  ],
  "hint": "A blog about security.",
  "explanation": "The AWS Security Blog publishes articles on security features, best practices and guidance.",
  "optionNotes": [
   "Correct: the Security Blog has these articles.",
   "Wrong: the calculator estimates cost.",
   "Wrong: the Health Dashboard shows service events.",
   "Wrong: Marketplace sells third-party products."
  ],
  "refs": [
   "https://aws.amazon.com/blogs/security/"
  ],
  "visual": {
   "use": "security-info",
   "map": [
    "blog",
    null,
    null,
    "marketplace"
   ]
  }
 },
 {
  "id": "clf-q-2.4.3-02",
  "skill": "2.4.3",
  "type": "single",
  "question": "A user wants step-by-step answers to common AWS questions, such as how to fix an access denied error on an S3 bucket. Which resource fits?",
  "options": [
   "AWS Knowledge Center",
   "AWS Artifact",
   "AWS Organizations",
   "AWS Cost Explorer"
  ],
  "answer": [
   0
  ],
  "hint": "A collection of answers to frequent questions.",
  "explanation": "The AWS Knowledge Center, on AWS re:Post, has articles that answer common questions and problems.",
  "optionNotes": [
   "Correct: Knowledge Center answers common questions.",
   "Wrong: Artifact provides compliance reports.",
   "Wrong: Organizations manages accounts.",
   "Wrong: Cost Explorer shows spending."
  ],
  "refs": [
   "https://aws.amazon.com/premiumsupport/knowledge-center/"
  ],
  "visual": {
   "use": "security-info",
   "map": [
    "kc",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.4.3-03",
  "skill": "2.4.3",
  "type": "single",
  "question": "Which site is AWS's central page for security resources, compliance information and security bulletins?",
  "options": [
   "AWS Security Center",
   "AWS Marketplace",
   "AWS Pricing Calculator",
   "Amazon CloudWatch"
  ],
  "answer": [
   0
  ],
  "hint": "The security landing page.",
  "explanation": "The AWS Security Center (aws.amazon.com/security) gathers AWS security resources, compliance information and security bulletins.",
  "optionNotes": [
   "Correct: it is AWS's central security page.",
   "Wrong: Marketplace sells third-party software.",
   "Wrong: the calculator estimates cost.",
   "Wrong: CloudWatch monitors resources."
  ],
  "refs": [
   "https://aws.amazon.com/security/"
  ],
  "visual": {
   "use": "security-info",
   "map": [
    "center",
    "marketplace",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.4.3-04",
  "skill": "2.4.3",
  "type": "multi",
  "question": "Which TWO are sources of AWS security information rather than tools that check a customer's account? (Select TWO.)",
  "options": [
   "AWS Security Blog",
   "AWS Knowledge Center",
   "AWS Trusted Advisor",
   "Amazon Inspector",
   "AWS Security Hub"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Three of these look at your own resources.",
  "explanation": "The Security Blog and Knowledge Center are information sources. Trusted Advisor, Inspector and Security Hub analyze resources in your account.",
  "optionNotes": [
   "Correct: an information source.",
   "Correct: an information source.",
   "Wrong: checks your account.",
   "Wrong: scans your workloads.",
   "Wrong: checks your account against standards."
  ],
  "refs": [
   "https://aws.amazon.com/blogs/security/",
   "https://aws.amazon.com/premiumsupport/knowledge-center/",
   "https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html"
  ],
  "visual": {
   "use": "security-info",
   "map": [
    "blog",
    "kc",
    "ta",
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.4.4-01",
  "skill": "2.4.4",
  "type": "single",
  "question": "Which service inspects an AWS environment and makes recommendations in areas such as security, cost and fault tolerance, based on AWS best practices?",
  "options": [
   "AWS Trusted Advisor",
   "AWS Artifact",
   "AWS Marketplace",
   "AWS Certificate Manager (ACM)"
  ],
  "answer": [
   0
  ],
  "hint": "An advisor that checks the account.",
  "explanation": "AWS Trusted Advisor inspects your environment and recommends ways to save money, improve availability and performance, and close security gaps.",
  "optionNotes": [
   "Correct: Trusted Advisor checks your account.",
   "Wrong: Artifact provides reports.",
   "Wrong: Marketplace sells software.",
   "Wrong: ACM manages certificates."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html"
  ],
  "visual": {
   "use": "security-info",
   "map": [
    "ta",
    null,
    "marketplace",
    null
   ]
  }
 },
 {
  "id": "clf-q-2.4.4-02",
  "skill": "2.4.4",
  "type": "single",
  "question": "With the Basic Support plan, which Trusted Advisor checks can a customer use?",
  "options": [
   "Only cost optimization checks",
   "All checks in every category",
   "No checks at all",
   "All service limit checks and selected security and fault tolerance checks"
  ],
  "answer": [
   3
  ],
  "hint": "Basic includes a starter set.",
  "explanation": "With Basic Support, you can use all checks in the Service Limits category and selected checks in the Security and Fault tolerance categories.",
  "optionNotes": [
   "Wrong: cost checks need a higher plan.",
   "Wrong: all checks need a higher plan.",
   "Wrong: Basic includes some checks.",
   "Correct: this is what Basic includes."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html"
  ],
  "visual": {
   "use": "security-info",
   "map": [
    null,
    null,
    null,
    "ta"
   ]
  }
 },
 {
  "id": "clf-q-2.4.4-03",
  "skill": "2.4.4",
  "type": "single",
  "question": "A company wants a single score of how well its accounts follow AWS Foundational Security Best Practices. Which service provides this?",
  "options": [
   "AWS Security Hub",
   "AWS Marketplace",
   "AWS Knowledge Center",
   "AWS Budgets"
  ],
  "answer": [
   0
  ],
  "hint": "Security posture against standards.",
  "explanation": "AWS Security Hub assesses your environment against standards such as AWS Foundational Security Best Practices and collects findings from other services.",
  "optionNotes": [
   "Correct: Security Hub checks against standards.",
   "Wrong: Marketplace sells software.",
   "Wrong: Knowledge Center answers questions.",
   "Wrong: Budgets tracks spending."
  ],
  "refs": [
   "https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html"
  ],
  "visual": {
   "use": "security-services",
   "map": [
    "securityhub",
    null,
    null,
    null
   ]
  }
 },
 {
  "id": "clf-q-2.4.4-04",
  "skill": "2.4.4",
  "type": "multi",
  "question": "Which TWO services can find security issues in a customer's own AWS resources? (Select TWO.)",
  "options": [
   "AWS Trusted Advisor",
   "Amazon Inspector",
   "AWS Security Blog",
   "AWS Knowledge Center",
   "AWS Marketplace"
  ],
  "answer": [
   0,
   1
  ],
  "hint": "Which ones look at your resources?",
  "explanation": "Trusted Advisor runs security checks on your account, and Inspector scans workloads for vulnerabilities. The blog, Knowledge Center and Marketplace are information or products.",
  "optionNotes": [
   "Correct: checks your account.",
   "Correct: scans your workloads.",
   "Wrong: an information source.",
   "Wrong: an information source.",
   "Wrong: a software catalog."
  ],
  "refs": [
   "https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html",
   "https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html"
  ],
  "visual": {
   "use": "security-info",
   "map": [
    "ta",
    null,
    "blog",
    "kc",
    "marketplace"
   ]
  }
 }
]);
