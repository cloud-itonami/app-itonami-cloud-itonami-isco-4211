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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-4211 under ADR-2608130100 and ADR-0093.",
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

export const objTellerWindow = defineObject({
  apiName: "TellerWindow",
  displayName: "Teller Window",
  pluralDisplayName: "Teller Windows",
  description: "A physical or virtual teller station where customer-facing banking transactions are conducted.",
  primaryKeyPropertyApiName: "windowId",
  titlePropertyApiName: "windowId",
  implementsInterfaces: interfaceMapping,
  properties: {
    windowId: str(),
    stationLabel: str(),
    isActive: bool(),
    lastCalibratedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCashDrawer = defineObject({
  apiName: "CashDrawer",
  displayName: "Cash Drawer",
  pluralDisplayName: "Cash Drawers",
  description: "A physical cash-drawer unit associated with a teller window, managed by the document-handling robot.",
  primaryKeyPropertyApiName: "drawerId",
  titlePropertyApiName: "drawerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    drawerId: str(),
    balanceAmount: dbl(),
    reconciliationStatus: str(),
    lastReconciledAt: ts(),
    windowId: str(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTransactionSlip = defineObject({
  apiName: "TransactionSlip",
  displayName: "Transaction Slip",
  pluralDisplayName: "Transaction Slips",
  description: "A physical or digital record of a single banking transaction filed by the document-handling robot.",
  primaryKeyPropertyApiName: "slipId",
  titlePropertyApiName: "slipId",
  implementsInterfaces: interfaceMapping,
  properties: {
    slipId: str(),
    transactionType: str(),
    amount: dbl(),
    filedAt: ts(),
    windowId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTellerActor = defineObject({
  apiName: "TellerActor",
  displayName: "Teller Actor",
  pluralDisplayName: "Teller Actors",
  description: "An autonomous actor that proposes teller actions and routes them through the governor gate.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    actorState: str(),
    proposedActionCount: int(),
    lastHeartbeatAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTellerServicesGovernor = defineObject({
  apiName: "TellerServicesGovernor",
  displayName: "Teller Services Governor",
  pluralDisplayName: "Teller Services Governors",
  description: "An independent governance layer that gates high-risk or safety-critical teller actions before execution.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    gatePolicy: str(),
    humanApprovalRequired: bool(),
    lastPolicyUpdateAt: ts(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityVerificationRecord = defineObject({
  apiName: "IdentityVerificationRecord",
  displayName: "Identity Verification Record",
  pluralDisplayName: "Identity Verification Records",
  description: "A record of customer identity verification performed during a teller interaction.",
  primaryKeyPropertyApiName: "verificationId",
  titlePropertyApiName: "verificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verificationId: str(),
    method: str(),
    isVerified: bool(),
    verifiedAt: ts(),
    slipId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWindowHasCashDrawer = defineLink({
  apiName: "windowHasCashDrawer",
  one: {
    object: objTellerWindow,
    metadata: {
      apiName: "cashDrawers",
      displayName: "cashDrawers",
      pluralDisplayName: "cashDrawers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCashDrawer,
    metadata: {
      apiName: "tellerWindow",
      displayName: "tellerWindow",
      pluralDisplayName: "tellerWindow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "windowId",
});

export const linkWindowHostsTransactionSlips = defineLink({
  apiName: "windowHostsTransactionSlips",
  one: {
    object: objTellerWindow,
    metadata: {
      apiName: "transactionSlips",
      displayName: "transactionSlips",
      pluralDisplayName: "transactionSlips",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTransactionSlip,
    metadata: {
      apiName: "tellerWindow",
      displayName: "tellerWindow",
      pluralDisplayName: "tellerWindow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "windowId",
});

export const linkTellerActorProposesToGovernor = defineLink({
  apiName: "tellerActorProposesToGovernor",
  one: {
    object: objTellerActor,
    metadata: {
      apiName: "governorGates",
      displayName: "governorGates",
      pluralDisplayName: "governorGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTellerServicesGovernor,
    metadata: {
      apiName: "proposingActors",
      displayName: "proposingActors",
      pluralDisplayName: "proposingActors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkTransactionSlipRequiresVerification = defineLink({
  apiName: "transactionSlipRequiresVerification",
  one: {
    object: objTransactionSlip,
    metadata: {
      apiName: "verificationRecords",
      displayName: "verificationRecords",
      pluralDisplayName: "verificationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityVerificationRecord,
    metadata: {
      apiName: "transactionSlip",
      displayName: "transactionSlip",
      pluralDisplayName: "transactionSlip",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "slipId",
});

export const linkCashDrawerReconciledByActor = defineLink({
  apiName: "cashDrawerReconciledByActor",
  one: {
    object: objTellerActor,
    metadata: {
      apiName: "reconciledDrawers",
      displayName: "reconciledDrawers",
      pluralDisplayName: "reconciledDrawers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCashDrawer,
    metadata: {
      apiName: "reconcilingActor",
      displayName: "reconcilingActor",
      pluralDisplayName: "reconcilingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const actionReconcileCashDrawer = defineCreateObjectAction({
  objectType: objCashDrawer,
  apiName: "reconcile-cash-drawer",
  displayName: "Reconcile Cash Drawer",
  description: "Trigger the document-handling robot to perform a full cash-drawer reconciliation cycle.",
  status: "active",
  parameterConfiguration: {
    drawerId: reqStr(),
    balanceAmount: reqDbl(),
    reconciliationStatus: reqStr(),
    lastReconciledAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGateTellerAction = defineCreateObjectAction({
  objectType: objTellerServicesGovernor,
  apiName: "gate-teller-action",
  displayName: "Gate Teller Action",
  description: "Submit a proposed teller action to the governor for approval or denial based on risk policy.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    gatePolicy: reqStr(),
    humanApprovalRequired: reqBool(),
    lastPolicyUpdateAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileTransactionSlip = defineCreateObjectAction({
  objectType: objTransactionSlip,
  apiName: "file-transaction-slip",
  displayName: "File Transaction Slip",
  description: "File a completed transaction slip into the teller window's record set.",
  status: "active",
  parameterConfiguration: {
    slipId: reqStr(),
    transactionType: reqStr(),
    amount: reqDbl(),
    filedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCustomerIdentity = defineCreateObjectAction({
  objectType: objIdentityVerificationRecord,
  apiName: "verify-customer-identity",
  displayName: "Verify Customer Identity",
  description: "Initiate and record a customer identity verification during a teller interaction.",
  status: "active",
  parameterConfiguration: {
    verificationId: reqStr(),
    method: reqStr(),
    isVerified: reqBool(),
    verifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateTellerWindow = defineCreateObjectAction({
  objectType: objTellerWindow,
  apiName: "activate-teller-window",
  displayName: "Activate Teller Window",
  description: "Bring a teller window online and associate it with the active document-handling robot.",
  status: "active",
  parameterConfiguration: {
    windowId: reqStr(),
    stationLabel: reqStr(),
    isActive: reqBool(),
    lastCalibratedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
