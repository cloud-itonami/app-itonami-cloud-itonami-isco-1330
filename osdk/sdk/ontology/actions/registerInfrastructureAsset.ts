import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerInfrastructureAsset {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetTag: {
      displayName: 'AssetTag';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastInventoryCheck: {
      displayName: 'LastInventoryCheck';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    powerDrawKw: {
      displayName: 'PowerDrawKw';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    rackPosition: {
      displayName: 'RackPosition';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Register a new physical or logical asset into the managed inventory.
   */
  export interface Params {
    readonly assetTag: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInventoryCheck?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly powerDrawKw: ActionParam.PrimitiveType<'double'>;

    readonly rackPosition: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new physical or logical asset into the managed inventory.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerInfrastructureAsset.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerInfrastructureAsset.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new physical or logical asset into the managed inventory.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetTag
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInventoryCheck]
 * @param {ActionParam.PrimitiveType<"double">} powerDrawKw
 * @param {ActionParam.PrimitiveType<"integer">} rackPosition
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerInfrastructureAsset extends ActionDefinition<registerInfrastructureAsset.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerInfrastructureAsset';
    description: 'Register a new physical or logical asset into the managed inventory.';
    displayName: 'Register Infrastructure Asset';
    modifiedEntities: {
      InfrastructureAsset: {
        created: true;
        modified: false;
      };
    };
    parameters: registerInfrastructureAsset.ParamsDefinition;
    rid: 'ri.action.register-infrastructure-asset';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-infrastructure-asset';

    signatures: registerInfrastructureAsset.Signatures;
  };
  apiName: 'registerInfrastructureAsset';
  type: 'action';
  unsanitizedApiName: 'register-infrastructure-asset';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerInfrastructureAsset: registerInfrastructureAsset = {
  apiName: 'registerInfrastructureAsset',
  type: 'action',
  unsanitizedApiName: 'register-infrastructure-asset',
  osdkMetadata: $osdkMetadata,
};
