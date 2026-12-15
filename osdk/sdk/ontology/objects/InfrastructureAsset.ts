import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WalkthroughRecord } from './WalkthroughRecord.js';
import type { ServiceEngagement } from './ServiceEngagement.js';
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

export namespace InfrastructureAsset {
  export type PropertyKeys =
    | 'assetTag'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isOperational'
    | 'lastInventoryCheck'
    | 'powerDrawKw'
    | 'rackPosition'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly engagements: $SingleLinkAccessor<ServiceEngagement>;
    readonly inspectedAssets: $SingleLinkAccessor<WalkthroughRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssetTag'
     */
    readonly assetTag: $PropType['string'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'IsOperational'
     */
    readonly isOperational: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInventoryCheck'
     */
    readonly lastInventoryCheck: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PowerDrawKw'
     */
    readonly powerDrawKw: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RackPosition'
     */
    readonly rackPosition: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<InfrastructureAsset, InfrastructureAsset.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InfrastructureAsset.Props = keyof InfrastructureAsset.Props,
  > = $Osdk.Instance<InfrastructureAsset, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InfrastructureAsset.Props = keyof InfrastructureAsset.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface InfrastructureAsset extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'InfrastructureAsset';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: InfrastructureAsset.ObjectSet;
    props: InfrastructureAsset.Props;
    linksType: InfrastructureAsset.Links;
    strictProps: InfrastructureAsset.StrictProps;
    requiredProps: 'entityId';
    apiName: 'InfrastructureAsset';
    description: 'A physical or logical asset (server, switch, cable run) managed by the IT services practice.';
    displayName: 'Infrastructure Asset';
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
      engagements: $ObjectMetadata.Link<ServiceEngagement, false>;
      inspectedAssets: $ObjectMetadata.Link<WalkthroughRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssetTag'
       */
      assetTag: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsOperational'
       */
      isOperational: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInventoryCheck'
       */
      lastInventoryCheck: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PowerDrawKw'
       */
      powerDrawKw: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RackPosition'
       */
      rackPosition: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.InfrastructureAsset';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const InfrastructureAsset = {
  type: 'object',
  apiName: 'InfrastructureAsset',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.InfrastructureAsset',
  },
} satisfies InfrastructureAsset & { internalDoNotUseMetadata: { rid: string } } as InfrastructureAsset;
