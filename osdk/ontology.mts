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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-dol under ADR-2608130100 and ADR-0093.",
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

export const objLaborStandardsStatute = defineObject({
  apiName: "LaborStandardsStatute",
  displayName: "Labor Standards Statute",
  pluralDisplayName: "Labor Standards Statutes",
  description: "A federal labor-standards statute (SCA, DBRA, PCA, OFCCP) that governs specific categories of federal procurement contracts.",
  primaryKeyPropertyApiName: "statuteId",
  titlePropertyApiName: "statuteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    statuteId: str(),
    statuteCode: str(),
    statuteName: str(),
    enactedYear: int(),
    appliesToContractType: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementContract = defineObject({
  apiName: "ProcurementContract",
  displayName: "Procurement Contract",
  pluralDisplayName: "Procurement Contracts",
  description: "A federal procurement contract subject to DOL labor-standards compliance obligations.",
  primaryKeyPropertyApiName: "contractId",
  titlePropertyApiName: "contractId",
  implementsInterfaces: interfaceMapping,
  properties: {
    contractId: str(),
    contractNumber: str(),
    contractTitle: str(),
    principalPurpose: str(),
    awardingAgency: str(),
    contractValue: dbl(),
    effectiveDate: ts(),
    statuteId: str(),
    contractorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific labor-standards obligation derived from a statute and applicable to a procurement contract.",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    obligationCode: str(),
    obligationDescription: str(),
    severity: str(),
    deadlineDays: int(),
    isVerified: bool(),
    statuteId: str(),
    contractId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A phase in the DOL compliance lifecycle (intake, assessment, remediation, attestation, monitoring).",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    phaseOrder: int(),
    estimatedDurationDays: int(),
    isCurrent: bool(),
    startedAt: ts(),
    contractId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceRegistryEntry = defineObject({
  apiName: "ComplianceRegistryEntry",
  displayName: "Compliance Registry Entry",
  pluralDisplayName: "Compliance Registry Entrys",
  description: "An immutable audit-ledger entry recording a compliance event or determination.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    entryType: str(),
    recordedAt: ts(),
    recordedBy: str(),
    findingSummary: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContractorProfile = defineObject({
  apiName: "ContractorProfile",
  displayName: "Contractor Profile",
  pluralDisplayName: "Contractor Profiles",
  description: "A registered federal contractor subject to DOL labor-standards compliance navigation.",
  primaryKeyPropertyApiName: "contractorId",
  titlePropertyApiName: "contractorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    contractorId: str(),
    legalEntityName: str(),
    ueiNumber: str(),
    registrationDate: ts(),
    ofccpCovered: bool(),
    employeeCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStatuteGovernsContract = defineLink({
  apiName: "statuteGovernsContract",
  one: {
    object: objLaborStandardsStatute,
    metadata: {
      apiName: "governedContracts",
      displayName: "governedContracts",
      pluralDisplayName: "governedContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementContract,
    metadata: {
      apiName: "governingStatute",
      displayName: "governingStatute",
      pluralDisplayName: "governingStatute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "statuteId",
});

export const linkStatuteCreatesObligation = defineLink({
  apiName: "statuteCreatesObligation",
  one: {
    object: objLaborStandardsStatute,
    metadata: {
      apiName: "derivedObligations",
      displayName: "derivedObligations",
      pluralDisplayName: "derivedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "sourceStatute",
      displayName: "sourceStatute",
      pluralDisplayName: "sourceStatute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "statuteId",
});

export const linkContractHasObligation = defineLink({
  apiName: "contractHasObligation",
  one: {
    object: objProcurementContract,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "contract",
      displayName: "contract",
      pluralDisplayName: "contract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contractId",
});

export const linkContractHasPhase = defineLink({
  apiName: "contractHasPhase",
  one: {
    object: objProcurementContract,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "contract",
      displayName: "contract",
      pluralDisplayName: "contract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contractId",
});

export const linkContractorHasContract = defineLink({
  apiName: "contractorHasContract",
  one: {
    object: objContractorProfile,
    metadata: {
      apiName: "contracts",
      displayName: "contracts",
      pluralDisplayName: "contracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementContract,
    metadata: {
      apiName: "contractor",
      displayName: "contractor",
      pluralDisplayName: "contractor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contractorId",
});

export const actionRegisterComplianceObligation = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "register-compliance-obligation",
  displayName: "Register Compliance Obligation",
  description: "Creates a new compliance obligation linked to a statute and procurement contract, setting severity and deadline.",
  status: "active",
  parameterConfiguration: {
    obligationId: reqStr(),
    obligationCode: reqStr(),
    obligationDescription: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Transitions a contract's compliance lifecycle to the next phase, marking the current phase as complete.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    estimatedDurationDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordRegistryEntry = defineCreateObjectAction({
  objectType: objComplianceRegistryEntry,
  apiName: "record-registry-entry",
  displayName: "Record Registry Entry",
  description: "Appends an immutable audit-ledger entry documenting a compliance determination or finding.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    entryType: reqStr(),
    recordedAt: reqTs(),
    recordedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyObligation = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "verify-obligation",
  displayName: "Verify Obligation",
  description: "Marks a compliance obligation as verified after evidence of compliance has been reviewed.",
  status: "active",
  parameterConfiguration: {
    obligationId: reqStr(),
    obligationCode: reqStr(),
    obligationDescription: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateContractorProfile = defineCreateObjectAction({
  objectType: objContractorProfile,
  apiName: "update-contractor-profile",
  displayName: "Update Contractor Profile",
  description: "Updates contractor registration details including OFCCP coverage status and employee count.",
  status: "active",
  parameterConfiguration: {
    contractorId: reqStr(),
    legalEntityName: reqStr(),
    ueiNumber: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
