import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openServiceEngagement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    businessName: {
      displayName: 'BusinessName';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    monthlyFeeYen: {
      displayName: 'MonthlyFeeYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    scopeDescription: {
      displayName: 'ScopeDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signedAt: {
      displayName: 'SignedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Create a new service engagement with a small business for infrastructure management.
   */
  export interface Params {
    readonly businessName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly monthlyFeeYen: ActionParam.PrimitiveType<'double'>;

    readonly scopeDescription: ActionParam.PrimitiveType<'string'>;

    readonly signedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new service engagement with a small business for infrastructure management.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openServiceEngagement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openServiceEngagement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new service engagement with a small business for infrastructure management.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} businessName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"double">} monthlyFeeYen
 * @param {ActionParam.PrimitiveType<"string">} scopeDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [signedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openServiceEngagement extends ActionDefinition<openServiceEngagement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openServiceEngagement';
    description: 'Create a new service engagement with a small business for infrastructure management.';
    displayName: 'Open Service Engagement';
    modifiedEntities: {
      ServiceEngagement: {
        created: true;
        modified: false;
      };
    };
    parameters: openServiceEngagement.ParamsDefinition;
    rid: 'ri.action.open-service-engagement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-service-engagement';

    signatures: openServiceEngagement.Signatures;
  };
  apiName: 'openServiceEngagement';
  type: 'action';
  unsanitizedApiName: 'open-service-engagement';
  osdkMetadata: typeof $osdkMetadata;
}

export const openServiceEngagement: openServiceEngagement = {
  apiName: 'openServiceEngagement',
  type: 'action',
  unsanitizedApiName: 'open-service-engagement',
  osdkMetadata: $osdkMetadata,
};
