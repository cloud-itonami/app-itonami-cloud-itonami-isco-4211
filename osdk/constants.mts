export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4211" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-421-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tellerservicesisco4211" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4211" as const;
export const ONTOLOGY_DISPLAY_NAME = "Bank Teller Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent financial-services teller practice where a document-handling robot performs cash-drawer reconciliation under a governor-gated actor model." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/teller-services-isco-4211-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TellerWindow": "windowId",
  "CashDrawer": "drawerId",
  "TransactionSlip": "slipId",
  "TellerActor": "actorId",
  "TellerServicesGovernor": "governorId",
  "IdentityVerificationRecord": "verificationId"
} as const;
export const ACTION_BINDINGS = {
  "reconcile-cash-drawer": {
    "objectType": "CashDrawer",
    "primaryKey": "drawerId"
  },
  "gate-teller-action": {
    "objectType": "TellerServicesGovernor",
    "primaryKey": "governorId"
  },
  "file-transaction-slip": {
    "objectType": "TransactionSlip",
    "primaryKey": "slipId"
  },
  "verify-customer-identity": {
    "objectType": "IdentityVerificationRecord",
    "primaryKey": "verificationId"
  },
  "activate-teller-window": {
    "objectType": "TellerWindow",
    "primaryKey": "windowId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
