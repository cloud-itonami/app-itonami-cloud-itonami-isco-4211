import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TellerWindow } from './TellerWindow.js';
import type { TellerActor } from './TellerActor.js';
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

export namespace CashDrawer {
  export type PropertyKeys =
    | 'actorId'
    | 'balanceAmount'
    | 'createdAt'
    | 'drawerId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastReconciledAt'
    | 'reconciliationStatus'
    | 'updatedAt'
    | 'validationDigest'
    | 'windowId';

  export interface Links {
    readonly reconcilingActor: $SingleLinkAccessor<TellerActor>;
    readonly tellerWindow: $SingleLinkAccessor<TellerWindow>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorId'
     */
    readonly actorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BalanceAmount'
     */
    readonly balanceAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DrawerId'
     */
    readonly drawerId: $PropType['string'];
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
     *   display name: 'LastReconciledAt'
     */
    readonly lastReconciledAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReconciliationStatus'
     */
    readonly reconciliationStatus: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CashDrawer, CashDrawer.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CashDrawer.Props = keyof CashDrawer.Props,
  > = $Osdk.Instance<CashDrawer, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CashDrawer.Props = keyof CashDrawer.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CashDrawer extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CashDrawer';
  primaryKeyApiName: 'drawerId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CashDrawer.ObjectSet;
    props: CashDrawer.Props;
    linksType: CashDrawer.Links;
    strictProps: CashDrawer.StrictProps;
    requiredProps: 'drawerId';
    apiName: 'CashDrawer';
    description: 'A physical cash-drawer unit associated with a teller window, managed by the document-handling robot.';
    displayName: 'Cash Drawer';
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
      reconcilingActor: $ObjectMetadata.Link<TellerActor, false>;
      tellerWindow: $ObjectMetadata.Link<TellerWindow, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'drawerId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorId'
       */
      actorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BalanceAmount'
       */
      balanceAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DrawerId'
       */
      drawerId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'LastReconciledAt'
       */
      lastReconciledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReconciliationStatus'
       */
      reconciliationStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CashDrawer';
    status: 'ACTIVE';
    titleProperty: 'drawerId';
    type: 'object';
    visibility: undefined;
  };
}

export const CashDrawer = {
  type: 'object',
  apiName: 'CashDrawer',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'drawerId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CashDrawer',
  },
} satisfies CashDrawer & { internalDoNotUseMetadata: { rid: string } } as CashDrawer;
