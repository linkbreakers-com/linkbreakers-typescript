/* tslint:disable */
/* eslint-disable */
/**
 * Linkbreakers API
 * The Linkbreakers REST API: links, QR codes, workflows, visitors and analytics, as JSON over HTTPS. Send a workspace API token as `Authorization: Bearer <token>`.  ## Entry points  `GET https://api.linkbreakers.com/` and `GET https://api.linkbreakers.com/v1` answer without credentials with the API\'s name, version and links. This document is served at `https://api.linkbreakers.com/openapi.json`.  ## Rate limits  Every response describes where the caller stands in the IETF `RateLimit-Policy` and `RateLimit` header fields (draft-ietf-httpapi-ratelimit-headers), and in `RateLimit-Limit`, `RateLimit-Remaining`, `RateLimit-Reset` and `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` (a Unix timestamp) for clients that read those. A request past the limit gets `429 Too Many Requests` with `Retry-After` in seconds.  - Workspace API token: 720 requests per 60 seconds, per token. - Dashboard session or OAuth token: 600 requests per 60 seconds, per token. - No credentials: 300 requests per 60 seconds, per client IP.  Each plan also includes a number of API calls per billing cycle. Past it, calls answer `429` with the code `MAX_PUBLIC_API_QUERIED_REACHED` until the cycle renews or the plan changes.  ## Pagination  Every list pages with opaque cursors (AIP-158). Pass `pageSize`, then send the `nextPageToken` of each response back as `pageToken` (or its alias `cursor`) to get the next page. An empty or absent `nextPageToken` means the list is complete. Each list operation describes this in `x-pagination`.  ## Batches and background jobs  `POST /v1/links/bulk` creates up to 250 links in one transactional request; `POST /v1/links/batch` takes the same links as a bare JSON array. `POST /v1/links/bulk/jobs` accepts the same batch and answers `202 Accepted` at once with a link job and a `Location` header; poll `GET /v1/links/jobs/{id}` until `status` is `LINK_JOB_STATUS_SUCCEEDED` (the created link ids are in `linksBulkCreate.linkIds`) or `LINK_JOB_STATUS_FAILED` (`error` says why, and nothing was created). Link jobs can be read for 24 hours after they finish.  ## Paused workspaces  A free workspace whose members have not verified any email address is paused 7 days after sign-up. Its calls then answer `403` with the code `WORKSPACE_UNVERIFIED` and change nothing; QR codes and links keep working for visitors. To lift the pause, ask the workspace owner to verify their email: `POST /v1/members/email-verification` sends the verification email again, and works while the workspace is paused. `unverifiedPauseAt` on the workspace says when the pause starts.  ## Versioning and deprecation  The version is in the path: every operation lives under `/v1`. Within a version, changes are additive only: new operations, new optional request fields, new response fields and new enum values. Clients should ignore fields and enum values they do not know. Anything that would break an existing client ships under a new path version instead.  An operation is retired in two steps. First it is deprecated: it keeps working, is flagged `deprecated: true` in this document, and every response carries a `Deprecation` header field (RFC 9745) with the time it was deprecated and a `Link` with `rel=\"deprecation\"` to the policy. Then, at least 180 days later, it may be removed; that date is announced in advance in a `Sunset` header field (RFC 8594) and as `x-sunset` on the operation. The full policy: https://linkbreakers.com/help/article/api-versioning-and-deprecation-policy  A renamed operation keeps answering its former path while clients still call it, until that path\'s sunset at the latest: a former path no client calls for 14 days is removed. Responses on a former path carry the same `Deprecation`, `Sunset` and `Link` header fields; this document lists only the current path, and the policy lists the former paths that still answer.  ## Idempotent retries  Every POST, PUT and PATCH accepts an optional `Idempotency-Key` header (draft-ietf-httpapi-idempotency-key-header). Send a new unique value, such as a UUID, with each logical request and reuse it only to retry that request. A retry with the same key and the same request returns the first response, marked `Idempotent-Replayed: true`, instead of running again. Keys are scoped to the token and kept for 24 hours. The same key with a different request is refused with `422`, and a retry while the first request is still running gets `409` with `Retry-After`. Server errors (5xx) and refusals such as 401, 403 and 429 are not stored, so retrying them runs the request again.  ## Identifying your client  Send a `Linkbreakers-Client` request header saying which client made the call: `<client>/<version> (<details>)`, for example `my-integration/1.2.0 (python 3.12; linux)`. The official SDKs, the CLI and the MCP bridge set it for you, as `sdk-python/2.3.1 (python 3.12.4; linux)` or `cli/1.4.0 (darwin arm64)`. It is optional and changes nothing about how a request is handled; it tells us which clients and versions are in use, so we know what can be retired and what to fix first. Keep the details short and free of personal data. Browsers may send it too: it is allowed by CORS.
 *
 * The version of the OpenAPI document: 1.205.5
 * 
 *
 * NOTE: This class is auto generated by OpenAPI Generator (https://openapi-generator.tech).
 * https://openapi-generator.tech
 * Do not edit the class manually.
 */

import { mapValues } from '../runtime';
import type { WebhookStatus } from './WebhookStatus';
import {
    WebhookStatusFromJSON,
    WebhookStatusFromJSONTyped,
    WebhookStatusToJSON,
    WebhookStatusToJSONTyped,
} from './WebhookStatus';
import type { WebhookSource } from './WebhookSource';
import {
    WebhookSourceFromJSON,
    WebhookSourceFromJSONTyped,
    WebhookSourceToJSON,
    WebhookSourceToJSONTyped,
} from './WebhookSource';
import type { IntegrationDelivery } from './IntegrationDelivery';
import {
    IntegrationDeliveryFromJSON,
    IntegrationDeliveryFromJSONTyped,
    IntegrationDeliveryToJSON,
    IntegrationDeliveryToJSONTyped,
} from './IntegrationDelivery';

/**
 * An HTTPS endpoint that receives event notifications when its conditions are met.
 * @export
 * @interface Webhook
 */
export interface Webhook {
    /**
     * 
     * @type {Date}
     * @memberof Webhook
     */
    readonly createdAt?: Date;
    /**
     * 
     * @type {string}
     * @memberof Webhook
     */
    createdBy?: string;
    /**
     * Where, when and what it sends.
     * @type {IntegrationDelivery}
     * @memberof Webhook
     */
    delivery?: IntegrationDelivery;
    /**
     * 
     * @type {string}
     * @memberof Webhook
     */
    endpointUrl?: string;
    /**
     * Failed deliveries in a row since the last successful one. A delivery fails when
     * all 3 of its attempts fail. A successful delivery, or activating the webhook
     * again, resets it to 0; at 10 the webhook is disabled.
     * @type {number}
     * @memberof Webhook
     */
    readonly failureCount?: number;
    /**
     * 
     * @type {string}
     * @memberof Webhook
     */
    id?: string;
    /**
     * The timestamp when the webhook was last successfully delivered to the endpoint.
     * This field is only updated when the webhook endpoint responds with a 2xx status code.
     * Use this to track actual successful event notifications to external systems.
     * @type {Date}
     * @memberof Webhook
     */
    readonly lastDeliveredAt?: Date;
    /**
     * The timestamp when the webhook was last triggered (attempted), regardless of success or failure.
     * This field is updated on every webhook transmission attempt, including failed deliveries.
     * Use this to track webhook activity and debugging transmission issues.
     * @type {Date}
     * @memberof Webhook
     */
    readonly lastSentAt?: Date;
    /**
     * Filter webhook notifications by a specific link ID.
     * Only events from this link will trigger webhook notifications.
     * If empty, all links in the workspace will trigger notifications.
     * @type {string}
     * @memberof Webhook
     */
    linkId?: string;
    /**
     * 
     * @type {string}
     * @memberof Webhook
     */
    name?: string;
    /**
     * 
     * @type {WebhookSource}
     * @memberof Webhook
     */
    source?: WebhookSource;
    /**
     * 
     * @type {WebhookStatus}
     * @memberof Webhook
     */
    status?: WebhookStatus;
    /**
     * 
     * @type {number}
     * @memberof Webhook
     */
    readonly successCount?: number;
    /**
     * Filter webhook notifications by workflow step kinds.
     * Only workflow steps matching these kinds will trigger webhook notifications:
     * KIND_ENTRY sends visit.entered, KIND_INTERACTION visit.interacted,
     * KIND_CONDITION visit.routed and KIND_EXIT visit.exited.
     * If empty, all workflow step kinds will trigger notifications.
     * @type {Array<WebhookTriggersEnum>}
     * @memberof Webhook
     */
    triggers?: Array<WebhookTriggersEnum>;
    /**
     * 
     * @type {Date}
     * @memberof Webhook
     */
    readonly updatedAt?: Date;
    /**
     * 
     * @type {string}
     * @memberof Webhook
     */
    workspaceId?: string;
}


/**
 * @export
 */
export const WebhookTriggersEnum = {
    KindUnspecified: 'KIND_UNSPECIFIED',
    KindEntry: 'KIND_ENTRY',
    KindExit: 'KIND_EXIT',
    KindInteraction: 'KIND_INTERACTION',
    KindCondition: 'KIND_CONDITION'
} as const;
export type WebhookTriggersEnum = typeof WebhookTriggersEnum[keyof typeof WebhookTriggersEnum];


/**
 * Check if a given object implements the Webhook interface.
 */
export function instanceOfWebhook(value: object): value is Webhook {
    return true;
}

export function WebhookFromJSON(json: any): Webhook {
    return WebhookFromJSONTyped(json, false);
}

export function WebhookFromJSONTyped(json: any, ignoreDiscriminator: boolean): Webhook {
    if (json == null) {
        return json;
    }
    return {
        
        'createdAt': json['createdAt'] == null ? undefined : (new Date(json['createdAt'])),
        'createdBy': json['createdBy'] == null ? undefined : json['createdBy'],
        'delivery': json['delivery'] == null ? undefined : IntegrationDeliveryFromJSON(json['delivery']),
        'endpointUrl': json['endpointUrl'] == null ? undefined : json['endpointUrl'],
        'failureCount': json['failureCount'] == null ? undefined : json['failureCount'],
        'id': json['id'] == null ? undefined : json['id'],
        'lastDeliveredAt': json['lastDeliveredAt'] == null ? undefined : (new Date(json['lastDeliveredAt'])),
        'lastSentAt': json['lastSentAt'] == null ? undefined : (new Date(json['lastSentAt'])),
        'linkId': json['linkId'] == null ? undefined : json['linkId'],
        'name': json['name'] == null ? undefined : json['name'],
        'source': json['source'] == null ? undefined : WebhookSourceFromJSON(json['source']),
        'status': json['status'] == null ? undefined : WebhookStatusFromJSON(json['status']),
        'successCount': json['successCount'] == null ? undefined : json['successCount'],
        'triggers': json['triggers'] == null ? undefined : json['triggers'],
        'updatedAt': json['updatedAt'] == null ? undefined : (new Date(json['updatedAt'])),
        'workspaceId': json['workspaceId'] == null ? undefined : json['workspaceId'],
    };
}

export function WebhookToJSON(json: any): Webhook {
    return WebhookToJSONTyped(json, false);
}

export function WebhookToJSONTyped(value?: Omit<Webhook, 'createdAt'|'failureCount'|'lastDeliveredAt'|'lastSentAt'|'successCount'|'updatedAt'> | null, ignoreDiscriminator: boolean = false): any {
    if (value == null) {
        return value;
    }

    return {
        
        'createdBy': value['createdBy'],
        'delivery': IntegrationDeliveryToJSON(value['delivery']),
        'endpointUrl': value['endpointUrl'],
        'id': value['id'],
        'linkId': value['linkId'],
        'name': value['name'],
        'source': WebhookSourceToJSON(value['source']),
        'status': WebhookStatusToJSON(value['status']),
        'triggers': value['triggers'],
        'workspaceId': value['workspaceId'],
    };
}

