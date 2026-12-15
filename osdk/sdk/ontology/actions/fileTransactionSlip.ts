import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileTransactionSlip {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amount: {
      displayName: 'Amount';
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
    filedAt: {
      displayName: 'FiledAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    slipId: {
      displayName: 'SlipId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transactionType: {
      displayName: 'TransactionType';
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
   * File a completed transaction slip into the teller window's record set.
   */
  export interface Params {
    readonly amount: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly slipId: ActionParam.PrimitiveType<'string'>;

    readonly transactionType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly windowId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * File a completed transaction slip into the teller window's record set.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileTransactionSlip.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileTransactionSlip.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * File a completed transaction slip into the teller window's record set.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} amount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} filedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} slipId
 * @param {ActionParam.PrimitiveType<"string">} transactionType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [windowId]
 */
export interface fileTransactionSlip extends ActionDefinition<fileTransactionSlip.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileTransactionSlip';
    description: "File a completed transaction slip into the teller window's record set.";
    displayName: 'File Transaction Slip';
    modifiedEntities: {
      TransactionSlip: {
        created: true;
        modified: false;
      };
    };
    parameters: fileTransactionSlip.ParamsDefinition;
    rid: 'ri.action.file-transaction-slip';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-transaction-slip';

    signatures: fileTransactionSlip.Signatures;
  };
  apiName: 'fileTransactionSlip';
  type: 'action';
  unsanitizedApiName: 'file-transaction-slip';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileTransactionSlip: fileTransactionSlip = {
  apiName: 'fileTransactionSlip',
  type: 'action',
  unsanitizedApiName: 'file-transaction-slip',
  osdkMetadata: $osdkMetadata,
};
