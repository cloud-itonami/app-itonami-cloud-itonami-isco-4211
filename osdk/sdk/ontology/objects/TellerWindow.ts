import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CashDrawer } from './CashDrawer.js';
import type { TransactionSlip } from './TransactionSlip.js';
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

export namespace TellerWindow {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastCalibratedAt'
    | 'stationLabel'
    | 'updatedAt'
    | 'validationDigest'
    | 'windowId';

  export interface Links {
    readonly cashDrawers: CashDrawer.ObjectSet;
    readonly transactionSlips: TransactionSlip.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'LastCalibratedAt'
     */
    readonly lastCalibratedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StationLabel'
     */
    readonly stationLabel: $PropType['string'] | undefined;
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
    readonly windowId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TellerWindow, TellerWindow.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TellerWindow.Props = keyof TellerWindow.Props,
  > = $Osdk.Instance<TellerWindow, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TellerWindow.Props = keyof TellerWindow.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TellerWindow extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TellerWindow';
  primaryKeyApiName: 'windowId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TellerWindow.ObjectSet;
    props: TellerWindow.Props;
    linksType: TellerWindow.Links;
    strictProps: TellerWindow.StrictProps;
    requiredProps: 'windowId';
    apiName: 'TellerWindow';
    description: 'A physical or virtual teller station where customer-facing banking transactions are conducted.';
    displayName: 'Teller Window';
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
      cashDrawers: $ObjectMetadata.Link<CashDrawer, true>;
      transactionSlips: $ObjectMetadata.Link<TransactionSlip, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'windowId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'LastCalibratedAt'
       */
      lastCalibratedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StationLabel'
       */
      stationLabel: $PropertyDef<'string', 'nullable', 'single'>;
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
      windowId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.TellerWindow';
    status: 'ACTIVE';
    titleProperty: 'windowId';
    type: 'object';
    visibility: undefined;
  };
}

export const TellerWindow = {
  type: 'object',
  apiName: 'TellerWindow',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'windowId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TellerWindow',
  },
} satisfies TellerWindow & { internalDoNotUseMetadata: { rid: string } } as TellerWindow;
