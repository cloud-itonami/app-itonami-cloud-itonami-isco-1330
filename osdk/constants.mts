export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1330" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-133-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itservicesmanagementisco1330" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1330" as const;
export const ONTOLOGY_DISPLAY_NAME = "IT Services Management Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent IT services manager overseeing infrastructure of a small business, with hardware-support robot walkthroughs gated by an IT Services Governor." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/it-services-management-isco-1330-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InfrastructureAsset": "entityId",
  "WalkthroughRecord": "entityId",
  "GovernanceGate": "entityId",
  "ServiceEngagement": "entityId",
  "ChangeRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-infrastructure-asset": {
    "objectType": "InfrastructureAsset",
    "primaryKey": "entityId"
  },
  "initiate-robot-walkthrough": {
    "objectType": "WalkthroughRecord",
    "primaryKey": "entityId"
  },
  "approve-governance-gate": {
    "objectType": "GovernanceGate",
    "primaryKey": "entityId"
  },
  "open-service-engagement": {
    "objectType": "ServiceEngagement",
    "primaryKey": "entityId"
  },
  "log-change-record": {
    "objectType": "ChangeRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
