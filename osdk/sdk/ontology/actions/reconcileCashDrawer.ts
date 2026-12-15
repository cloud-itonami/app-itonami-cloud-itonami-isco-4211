import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reconcileCashDrawer {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    balanceAmount: {
      displayName: 'BalanceAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    drawerId: {
      displayName: 'DrawerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    lastReconciledAt: {
      displayName: 'LastReconciledAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reconciliationStatus: {
      displayName: 'ReconciliationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    windowId: {
      displayName: 'WindowId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Trigger the document-handling robot to perform a full cash-drawer reconciliation cycle.
   */
  export interface Params {
    readonly actorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly balanceAmount: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly drawerId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastReconciledAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly reconciliationStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly windowId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger the document-handling robot to perform a full cash-drawer reconciliation cycle.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reconcileCashDrawer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reconcileCashDrawer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger the document-handling robot to perform a full cash-drawer reconciliation cycle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actorId]
 * @param {ActionParam.PrimitiveType<"double">} balanceAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} drawerId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastReconciledAt
 * @param {ActionParam.PrimitiveType<"string">} reconciliationStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [windowId]
 */
export interface reconcileCashDrawer extends ActionDefinition<reconcileCashDrawer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reconcileCashDrawer';
    description: 'Trigger the document-handling robot to perform a full cash-drawer reconciliation cycle.';
    displayName: 'Reconcile Cash Drawer';
    modifiedEntities: {
      CashDrawer: {
        created: true;
        modified: false;
      };
    };
    parameters: reconcileCashDrawer.ParamsDefinition;
    rid: 'ri.action.reconcile-cash-drawer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reconcile-cash-drawer';

    signatures: reconcileCashDrawer.Signatures;
  };
  apiName: 'reconcileCashDrawer';
  type: 'action';
  unsanitizedApiName: 'reconcile-cash-drawer';
  osdkMetadata: typeof $osdkMetadata;
}

export const reconcileCashDrawer: reconcileCashDrawer = {
  apiName: 'reconcileCashDrawer',
  type: 'action',
  unsanitizedApiName: 'reconcile-cash-drawer',
  osdkMetadata: $osdkMetadata,
};
