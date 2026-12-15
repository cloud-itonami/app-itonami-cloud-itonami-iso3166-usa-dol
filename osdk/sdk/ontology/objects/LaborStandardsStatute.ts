import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcurementContract } from './ProcurementContract.js';
import type { ComplianceObligation } from './ComplianceObligation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace LaborStandardsStatute {
  export type PropertyKeys =
    | 'appliesToContractType'
    | 'createdAt'
    | 'egressPermitted'
    | 'enactedYear'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'statuteCode'
    | 'statuteId'
    | 'statuteName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly derivedObligations: ComplianceObligation.ObjectSet;
    readonly governedContracts: ProcurementContract.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AppliesToContractType'
     */
    readonly appliesToContractType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnactedYear'
     */
    readonly enactedYear: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatuteCode'
     */
    readonly statuteCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatuteId'
     */
    readonly statuteId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StatuteName'
     */
    readonly statuteName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LaborStandardsStatute, LaborStandardsStatute.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LaborStandardsStatute.Props = keyof LaborStandardsStatute.Props,
  > = $Osdk.Instance<LaborStandardsStatute, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LaborStandardsStatute.Props = keyof LaborStandardsStatute.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LaborStandardsStatute extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LaborStandardsStatute';
  primaryKeyApiName: 'statuteId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LaborStandardsStatute.ObjectSet;
    props: LaborStandardsStatute.Props;
    linksType: LaborStandardsStatute.Links;
    strictProps: LaborStandardsStatute.StrictProps;
    requiredProps: 'statuteId';
    apiName: 'LaborStandardsStatute';
    description: 'A federal labor-standards statute (SCA, DBRA, PCA, OFCCP) that governs specific categories of federal procurement contracts.';
    displayName: 'Labor Standards Statute';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      derivedObligations: $ObjectMetadata.Link<ComplianceObligation, true>;
      governedContracts: $ObjectMetadata.Link<ProcurementContract, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'statuteId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppliesToContractType'
       */
      appliesToContractType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnactedYear'
       */
      enactedYear: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatuteCode'
       */
      statuteCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatuteId'
       */
      statuteId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatuteName'
       */
      statuteName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.LaborStandardsStatute';
    status: 'ACTIVE';
    titleProperty: 'statuteId';
    type: 'object';
    visibility: undefined;
  };
}

export const LaborStandardsStatute = {
  type: 'object',
  apiName: 'LaborStandardsStatute',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'statuteId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LaborStandardsStatute',
  },
} satisfies LaborStandardsStatute & { internalDoNotUseMetadata: { rid: string } } as LaborStandardsStatute;
