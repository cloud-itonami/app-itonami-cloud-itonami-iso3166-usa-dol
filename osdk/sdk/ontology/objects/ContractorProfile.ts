import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcurementContract } from './ProcurementContract.js';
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

export namespace ContractorProfile {
  export type PropertyKeys =
    | 'contractorId'
    | 'createdAt'
    | 'egressPermitted'
    | 'employeeCount'
    | 'executionMode'
    | 'governanceStatus'
    | 'legalEntityName'
    | 'ofccpCovered'
    | 'registrationDate'
    | 'ueiNumber'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly contracts: ProcurementContract.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ContractorId'
     */
    readonly contractorId: $PropType['string'];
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
     *   display name: 'EmployeeCount'
     */
    readonly employeeCount: $PropType['integer'] | undefined;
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
     *   display name: 'LegalEntityName'
     */
    readonly legalEntityName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OfccpCovered'
     */
    readonly ofccpCovered: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationDate'
     */
    readonly registrationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UeiNumber'
     */
    readonly ueiNumber: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ContractorProfile, ContractorProfile.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ContractorProfile.Props = keyof ContractorProfile.Props,
  > = $Osdk.Instance<ContractorProfile, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ContractorProfile.Props = keyof ContractorProfile.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ContractorProfile extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ContractorProfile';
  primaryKeyApiName: 'contractorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ContractorProfile.ObjectSet;
    props: ContractorProfile.Props;
    linksType: ContractorProfile.Links;
    strictProps: ContractorProfile.StrictProps;
    requiredProps: 'contractorId';
    apiName: 'ContractorProfile';
    description: 'A registered federal contractor subject to DOL labor-standards compliance navigation.';
    displayName: 'Contractor Profile';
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
      contracts: $ObjectMetadata.Link<ProcurementContract, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'contractorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ContractorId'
       */
      contractorId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'EmployeeCount'
       */
      employeeCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'LegalEntityName'
       */
      legalEntityName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfccpCovered'
       */
      ofccpCovered: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationDate'
       */
      registrationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UeiNumber'
       */
      ueiNumber: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ContractorProfile';
    status: 'ACTIVE';
    titleProperty: 'contractorId';
    type: 'object';
    visibility: undefined;
  };
}

export const ContractorProfile = {
  type: 'object',
  apiName: 'ContractorProfile',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'contractorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ContractorProfile',
  },
} satisfies ContractorProfile & { internalDoNotUseMetadata: { rid: string } } as ContractorProfile;
