import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TellerWindow } from './TellerWindow.js';
import type { IdentityVerificationRecord } from './IdentityVerificationRecord.js';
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

export namespace TransactionSlip {
  export type PropertyKeys =
    | 'amount'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'filedAt'
    | 'governanceStatus'
    | 'slipId'
    | 'transactionType'
    | 'updatedAt'
    | 'validationDigest'
    | 'windowId';

  export interface Links {
    readonly tellerWindow: $SingleLinkAccessor<TellerWindow>;
    readonly verificationRecords: IdentityVerificationRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Amount'
     */
    readonly amount: $PropType['double'] | undefined;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FiledAt'
     */
    readonly filedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SlipId'
     */
    readonly slipId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TransactionType'
     */
    readonly transactionType: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WindowId'
     */
    readonly windowId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TransactionSlip, TransactionSlip.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TransactionSlip.Props = keyof TransactionSlip.Props,
  > = $Osdk.Instance<TransactionSlip, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TransactionSlip.Props = keyof TransactionSlip.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TransactionSlip extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TransactionSlip';
  primaryKeyApiName: 'slipId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TransactionSlip.ObjectSet;
    props: TransactionSlip.Props;
    linksType: TransactionSlip.Links;
    strictProps: TransactionSlip.StrictProps;
    requiredProps: 'slipId';
    apiName: 'TransactionSlip';
    description: 'A physical or digital record of a single banking transaction filed by the document-handling robot.';
    displayName: 'Transaction Slip';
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
      tellerWindow: $ObjectMetadata.Link<TellerWindow, false>;
      verificationRecords: $ObjectMetadata.Link<IdentityVerificationRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'slipId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Amount'
       */
      amount: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FiledAt'
       */
      filedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SlipId'
       */
      slipId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransactionType'
       */
      transactionType: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WindowId'
       */
      windowId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TransactionSlip';
    status: 'ACTIVE';
    titleProperty: 'slipId';
    type: 'object';
    visibility: undefined;
  };
}

export const TransactionSlip = {
  type: 'object',
  apiName: 'TransactionSlip',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'slipId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TransactionSlip',
  },
} satisfies TransactionSlip & { internalDoNotUseMetadata: { rid: string } } as TransactionSlip;
