export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-dol" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dollaborstandardscompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166UsaDol" as const;
export const ONTOLOGY_DISPLAY_NAME = "DOL Labor-Standards Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating DOL labor-standards statutes (SCA, DBRA, PCA, OFCCP) applicable to federal procurement contracts under the USA-DOL agency blueprint." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/dol-labor-standards-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LaborStandardsStatute": "statuteId",
  "ProcurementContract": "contractId",
  "ComplianceObligation": "obligationId",
  "CompliancePhase": "phaseId",
  "ComplianceRegistryEntry": "entryId",
  "ContractorProfile": "contractorId"
} as const;
export const ACTION_BINDINGS = {
  "register-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "obligationId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "phaseId"
  },
  "record-registry-entry": {
    "objectType": "ComplianceRegistryEntry",
    "primaryKey": "entryId"
  },
  "verify-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "obligationId"
  },
  "update-contractor-profile": {
    "objectType": "ContractorProfile",
    "primaryKey": "contractorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
