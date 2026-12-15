import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-1330 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objInfrastructureAsset = defineObject({
  apiName: "InfrastructureAsset",
  displayName: "Infrastructure Asset",
  pluralDisplayName: "Infrastructure Assets",
  description: "A physical or logical asset (server, switch, cable run) managed by the IT services practice.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetTag: str(),
    rackPosition: int(),
    powerDrawKw: dbl(),
    isOperational: bool(),
    lastInventoryCheck: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWalkthroughRecord = defineObject({
  apiName: "WalkthroughRecord",
  displayName: "Walkthrough Record",
  pluralDisplayName: "Walkthrough Records",
  description: "A record of a hardware-support robot's server-room walkthrough including cable tracing and equipment inventory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotId: str(),
    startedAt: ts(),
    completedAt: ts(),
    cableTraceCount: int(),
    anomalyFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceGate = defineObject({
  apiName: "GovernanceGate",
  displayName: "Governance Gate",
  pluralDisplayName: "Governance Gates",
  description: "A governance decision point controlled by the IT Services Governor that approves or blocks proposed actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateLevel: str(),
    isApproved: bool(),
    approvedBy: str(),
    decisionTimestamp: ts(),
    rationale: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceEngagement = defineObject({
  apiName: "ServiceEngagement",
  displayName: "Service Engagement",
  pluralDisplayName: "Service Engagements",
  description: "A contractual engagement between the IT services practice and a small business for ongoing infrastructure management.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    businessName: str(),
    scopeDescription: str(),
    monthlyFeeYen: dbl(),
    isActive: bool(),
    signedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChangeRecord = defineObject({
  apiName: "ChangeRecord",
  displayName: "Change Record",
  pluralDisplayName: "Change Records",
  description: "An immutable audit-ledger entry recording a change to infrastructure or governance state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    changeType: str(),
    proposedBy: str(),
    gatedBy: str(),
    occurredAt: ts(),
    isReversible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssetWalkthrough = defineLink({
  apiName: "assetWalkthrough",
  one: {
    object: objWalkthroughRecord,
    metadata: {
      apiName: "walkthroughRecords",
      displayName: "walkthroughRecords",
      pluralDisplayName: "walkthroughRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInfrastructureAsset,
    metadata: {
      apiName: "inspectedAssets",
      displayName: "inspectedAssets",
      pluralDisplayName: "inspectedAssets",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGateChangeRecord = defineLink({
  apiName: "gateChangeRecord",
  one: {
    object: objGovernanceGate,
    metadata: {
      apiName: "governedChanges",
      displayName: "governedChanges",
      pluralDisplayName: "governedChanges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChangeRecord,
    metadata: {
      apiName: "governingGate",
      displayName: "governingGate",
      pluralDisplayName: "governingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementAsset = defineLink({
  apiName: "engagementAsset",
  one: {
    object: objServiceEngagement,
    metadata: {
      apiName: "managedAssets",
      displayName: "managedAssets",
      pluralDisplayName: "managedAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInfrastructureAsset,
    metadata: {
      apiName: "engagements",
      displayName: "engagements",
      pluralDisplayName: "engagements",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementWalkthrough = defineLink({
  apiName: "engagementWalkthrough",
  one: {
    object: objServiceEngagement,
    metadata: {
      apiName: "walkthroughRecords",
      displayName: "walkthroughRecords",
      pluralDisplayName: "walkthroughRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWalkthroughRecord,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGateWalkthrough = defineLink({
  apiName: "gateWalkthrough",
  one: {
    object: objGovernanceGate,
    metadata: {
      apiName: "governedWalkthroughs",
      displayName: "governedWalkthroughs",
      pluralDisplayName: "governedWalkthroughs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWalkthroughRecord,
    metadata: {
      apiName: "governingGate",
      displayName: "governingGate",
      pluralDisplayName: "governingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterInfrastructureAsset = defineCreateObjectAction({
  objectType: objInfrastructureAsset,
  apiName: "register-infrastructure-asset",
  displayName: "Register Infrastructure Asset",
  description: "Register a new physical or logical asset into the managed inventory.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetTag: reqStr(),
    rackPosition: reqInt(),
    powerDrawKw: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateRobotWalkthrough = defineCreateObjectAction({
  objectType: objWalkthroughRecord,
  apiName: "initiate-robot-walkthrough",
  displayName: "Initiate Robot Walkthrough",
  description: "Dispatch the hardware-support robot to perform a server-room walkthrough under governor gating.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernanceGate = defineCreateObjectAction({
  objectType: objGovernanceGate,
  apiName: "approve-governance-gate",
  displayName: "Approve Governance Gate",
  description: "Approve a pending governance gate decision for a proposed action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateLevel: reqStr(),
    isApproved: reqBool(),
    approvedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenServiceEngagement = defineCreateObjectAction({
  objectType: objServiceEngagement,
  apiName: "open-service-engagement",
  displayName: "Open Service Engagement",
  description: "Create a new service engagement with a small business for infrastructure management.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    businessName: reqStr(),
    scopeDescription: reqStr(),
    monthlyFeeYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogChangeRecord = defineCreateObjectAction({
  objectType: objChangeRecord,
  apiName: "log-change-record",
  displayName: "Log Change Record",
  description: "Append an immutable entry to the audit ledger recording a change event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    changeType: reqStr(),
    proposedBy: reqStr(),
    gatedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
