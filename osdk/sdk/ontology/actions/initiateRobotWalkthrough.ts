import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateRobotWalkthrough {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anomalyFlag: {
      displayName: 'AnomalyFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    cableTraceCount: {
      displayName: 'CableTraceCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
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
   * Dispatch the hardware-support robot to perform a server-room walkthrough under governor gating.
   */
  export interface Params {
    readonly anomalyFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly cableTraceCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatch the hardware-support robot to perform a server-room walkthrough under governor gating.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateRobotWalkthrough.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateRobotWalkthrough.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatch the hardware-support robot to perform a server-room walkthrough under governor gating.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [anomalyFlag]
 * @param {ActionParam.PrimitiveType<"integer">} [cableTraceCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateRobotWalkthrough extends ActionDefinition<initiateRobotWalkthrough.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateRobotWalkthrough';
    description: 'Dispatch the hardware-support robot to perform a server-room walkthrough under governor gating.';
    displayName: 'Initiate Robot Walkthrough';
    modifiedEntities: {
      WalkthroughRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateRobotWalkthrough.ParamsDefinition;
    rid: 'ri.action.initiate-robot-walkthrough';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-robot-walkthrough';

    signatures: initiateRobotWalkthrough.Signatures;
  };
  apiName: 'initiateRobotWalkthrough';
  type: 'action';
  unsanitizedApiName: 'initiate-robot-walkthrough';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateRobotWalkthrough: initiateRobotWalkthrough = {
  apiName: 'initiateRobotWalkthrough',
  type: 'action',
  unsanitizedApiName: 'initiate-robot-walkthrough',
  osdkMetadata: $osdkMetadata,
};
