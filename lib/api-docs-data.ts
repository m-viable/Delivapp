export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

export interface ApiHeader {
  name: string;
  description: string;
}

export interface ApiParam {
  name: string;
  type: string;
  required: boolean;
  description: string;
  children?: ApiParam[];
}

export interface ApiCodeExample {
  language: string;
  label: string;
  code: string;
}

export interface ApiEndpoint {
  id: string;
  method: HttpMethod;
  path: string;
  title: string;
  description: string;
  requestParams: ApiParam[];
  responseParams: ApiParam[];
  requestExamples: ApiCodeExample[];
  responseExamples: ApiCodeExample[];
  notes?: string[];
}

export interface ApiSection {
  id: string;
  title: string;
  description: string;
  baseUrl: string;
  endpoints: ApiEndpoint[];
}

export interface WebhookStatus {
  code: number;
  name: string;
  description: string;
}

export interface ErrorCode {
  code: number;
  meaning: string;
  description: string;
}

export interface ApiDocsData {
  version: string;
  lastUpdated: string;
  baseUrl: string;
  supportEmail: string;
  auth: {
    description: string;
    headers: ApiHeader[];
  };
  errorCodes: ErrorCode[];
  webhookStatuses: WebhookStatus[];
  sections: ApiSection[];
}

export const API_DOCS_DATA: ApiDocsData = {
  version: '1.0',
  lastUpdated: '2025-01-01',
  baseUrl: 'https://api.delivapp.com/data/api',
  supportEmail: 'dev@delivapp.com',
  auth: {
    description:
      'All API requests must include the following headers for authentication and content negotiation.',
    headers: [
      {
        name: 'Content-Type',
        description: 'application/json (or application/xml)',
      },
      {
        name: 'X-Parse-Application-Id',
        description: 'Integration Id provided by DelivApp platform',
      },
      {
        name: 'X-Parse-REST-API-Key',
        description: 'Integration API Key provided by DelivApp platform',
      },
    ],
  },
  errorCodes: [
    {
      code: 200,
      meaning: 'OK',
      description: 'Request processed successfully',
    },
    {
      code: 401,
      meaning: 'Not Authorized',
      description: 'Invalid or missing API credentials',
    },
    {
      code: 500,
      meaning: 'Server Unavailable',
      description: 'Internal server error',
    },
  ],
  webhookStatuses: [
    {
      code: 1,
      name: 'AcceptedByCarrier',
      description: 'Delivery accepted by carrier',
    },
    {
      code: 2,
      name: 'CourierAssociated',
      description: 'A rider was found and associated to order',
    },
    {
      code: 3,
      name: 'CourierArrivedToPickup',
      description: 'Rider arrived at pickup',
    },
    {
      code: 4,
      name: 'OrderPickedUp',
      description: 'Rider picked up an order',
    },
    {
      code: 5,
      name: 'OrderDelivering',
      description: 'Rider on the way to drop off',
    },
    {
      code: 6,
      name: 'CourierArrivedToDropOff',
      description: 'Rider arrived at drop off',
    },
    {
      code: 7,
      name: 'OrderDelivered',
      description: 'Delivered successfully',
    },
    {
      code: 8,
      name: 'OrderCanceled',
      description: 'Delivery cancelled',
    },
  ],
  sections: [
    // ─── Section 1: General Order API ───────────────────────────────────
    {
      id: 'general-order-api',
      title: 'General Order API',
      description:
        'Core endpoints for creating, canceling, and managing delivery orders on the DelivApp platform.',
      baseUrl: 'https://api.delivapp.com/data/api',
      endpoints: [
        // Endpoint 1: Create Order
        {
          id: 'create-order',
          method: 'POST',
          path: '/delivery',
          title: 'Create Order',
          description:
            'Submit the information regarding a new delivery order to DelivApp platform.',
          requestParams: [
            {
              name: 'RestID',
              type: 'string',
              required: true,
              description: 'Business entity Id',
            },
            {
              name: 'OrderID',
              type: 'string',
              required: true,
              description:
                'Order Id as shown in business entity - human readable',
            },
            {
              name: 'BarcodeID',
              type: 'string',
              required: false,
              description:
                'Unique POS order id. If provided will be used for reference.',
            },
            {
              name: 'CostName',
              type: 'string',
              required: false,
              description: 'Order recipient name',
            },
            {
              name: 'CostPhone',
              type: 'string',
              required: false,
              description:
                'Order recipient phone (national or international format)',
            },
            {
              name: 'Takeaway',
              type: 'string',
              required: false,
              description: 'Is order take away or delivery',
            },
            {
              name: 'CostAddCity',
              type: 'string',
              required: false,
              description: 'Order recipient city',
            },
            {
              name: 'CostAddStreet',
              type: 'string',
              required: false,
              description: 'Order recipient street',
            },
            {
              name: 'CostAddBuilding',
              type: 'string',
              required: false,
              description: 'Order recipient building number',
            },
            {
              name: 'CostAddApartment',
              type: 'string',
              required: false,
              description: 'Order recipient apartment',
            },
            {
              name: 'CostAddFloor',
              type: 'string',
              required: false,
              description: 'Order recipient floor',
            },
            {
              name: 'CostAddNotes',
              type: 'string',
              required: false,
              description: 'Order recipient address notes',
            },
            {
              name: 'CostAddPlace',
              type: 'string',
              required: false,
              description: 'Order recipient known place',
            },
            {
              name: 'VerifiedLocation',
              type: 'object',
              required: false,
              description: 'Verified geolocation for order delivery',
              children: [
                {
                  name: 'Latitude',
                  type: 'number',
                  required: true,
                  description: 'Latitude coordinate',
                },
                {
                  name: 'Longitude',
                  type: 'number',
                  required: true,
                  description: 'Longitude coordinate',
                },
              ],
            },
            {
              name: 'OrderRemark',
              type: 'string',
              required: false,
              description: 'Order remarks',
            },
            {
              name: 'OrderDate',
              type: 'string',
              required: false,
              description: 'Date format is dd/MM/yyyy',
            },
            {
              name: 'OrderTime',
              type: 'string',
              required: false,
              description: 'Time format is HH:mm',
            },
            {
              name: 'OrderTargetDate',
              type: 'string',
              required: false,
              description: 'Target delivery date (dd/MM/yyyy)',
            },
            {
              name: 'OrderTargetTime',
              type: 'string',
              required: false,
              description: 'Target delivery time (HH:mm)',
            },
            {
              name: 'ReadinessTime',
              type: 'integer',
              required: false,
              description: 'Readiness time in minutes',
            },
            {
              name: 'MaxDeliveryTime',
              type: 'integer',
              required: false,
              description: 'Delivery commitment time in minutes',
            },
            {
              name: 'ReadinessAbsDateTime',
              type: 'string',
              required: false,
              description: 'Readiness absolute date time (dd/MM/yyyy HH:mm)',
            },
            {
              name: 'OrderPrice',
              type: 'string',
              required: false,
              description: 'Order total price',
            },
            {
              name: 'DeliveryPrice',
              type: 'string',
              required: false,
              description: 'Delivery total price',
            },
            {
              name: 'OrderTotalCash',
              type: 'string',
              required: false,
              description: 'Order total payment by cash',
            },
            {
              name: 'IsCashPaid',
              type: 'string',
              required: false,
              description: 'Indicates if Cash payment is completed',
            },
            {
              name: 'IsCardPaid',
              type: 'string',
              required: false,
              description: 'Indicates if Credit Card payment is completed',
            },
            {
              name: 'IsCanceled',
              type: 'string',
              required: false,
              description: 'Is order canceled',
            },
            {
              name: 'VIP',
              type: 'string',
              required: false,
              description: 'Order has high priority if set to true',
            },
            {
              name: 'ExtraSize',
              type: 'string',
              required: false,
              description: 'Order is Extra Size if set to true',
            },
            {
              name: 'OrderContent',
              type: 'array',
              required: false,
              description: 'Order content information',
              children: [
                {
                  name: 'Quantity',
                  type: 'string',
                  required: false,
                  description: 'Item quantity',
                },
                {
                  name: 'Item',
                  type: 'string',
                  required: false,
                  description: 'Item name',
                },
                {
                  name: 'Price',
                  type: 'string',
                  required: false,
                  description: 'Item price',
                },
              ],
            },
            {
              name: 'OrderTags',
              type: 'array',
              required: false,
              description: 'Order tags array - for further filtering',
            },
            {
              name: 'DriverTip',
              type: 'string',
              required: false,
              description: 'Driver tip',
            },
            {
              name: 'OrderOriginateId',
              type: 'string',
              required: false,
              description: 'Order originate identifier',
            },
          ],
          responseParams: [
            {
              name: 'BarcodeId',
              type: 'string',
              required: true,
              description: 'Unique barcode identifier for the created order',
            },
          ],
          requestExamples: [
            {
              language: 'json',
              label: 'JSON',
              code: `{
  "RestID": "1-0000574",
  "OrderID": "000000",
  "OrderTime": "16:13",
  "OrderDate": "05/07/2016",
  "OrderTargetTime": "18:30",
  "OrderTargetDate": "05/07/2016",
  "ReadinessTime": "15",
  "OrderRemark": "Some note",
  "CostName": "John Smith",
  "CostPhone": "0547312312",
  "Takeaway": "false",
  "CostAddCity": "Tel Aviv",
  "CostAddStreet": "Herzel",
  "CostAddBuilding": "1",
  "CostAddApartment": "1",
  "VerifiedLocation": {
    "Latitude": 33.3,
    "Longitude": 31.2
  },
  "OrderPrice": "181",
  "OrderTotalCash": "181",
  "IsCashPaid": "false",
  "IsCardPaid": "true",
  "IsCanceled": "false",
  "VIP": "true",
  "ExtraSize": "true",
  "OrderTags": ["VIP", "Preorder"],
  "OrderContent": [
    { "Quantity": "1", "Item": "Item1 name", "Price": "29.90" },
    { "Quantity": "2", "Item": "Item2 name", "Price": "74.50" }
  ]
}`,
            },
          ],
          responseExamples: [
            {
              language: 'json',
              label: 'JSON',
              code: `{
  "BarcodeId": "abc-12345-def"
}`,
            },
          ],
        },

        // Endpoint 2: Cancel Order
        {
          id: 'cancel-order',
          method: 'POST',
          path: '/delivery/delete',
          title: 'Cancel Order',
          description:
            'Submit the information regarding a delivery order cancelation to DelivApp platform.',
          requestParams: [
            {
              name: 'RestID',
              type: 'string',
              required: true,
              description: 'Business entity Id',
            },
            {
              name: 'OrderID',
              type: 'string',
              required: true,
              description: 'Order Id',
            },
          ],
          responseParams: [],
          requestExamples: [
            {
              language: 'json',
              label: 'JSON',
              code: `{
  "RestID": "1-0000574",
  "OrderID": "000000"
}`,
            },
          ],
          responseExamples: [],
        },

        // Endpoint 3: Order Is Ready
        {
          id: 'order-is-ready',
          method: 'POST',
          path: '/delivery/ready',
          title: 'Order Is Ready',
          description:
            'Update status for delivery order - set order as Ready for Delivery.',
          requestParams: [
            {
              name: 'RestID',
              type: 'string',
              required: true,
              description: 'Business entity Id',
            },
            {
              name: 'OrderID',
              type: 'string',
              required: true,
              description: 'Order Id',
            },
          ],
          responseParams: [],
          requestExamples: [
            {
              language: 'json',
              label: 'JSON',
              code: `{
  "RestID": "1-0000574",
  "OrderID": "000000"
}`,
            },
          ],
          responseExamples: [],
        },

        // Endpoint 4: Order ETA
        {
          id: 'order-eta',
          method: 'POST',
          path: '/delivery/eta',
          title: 'Order ETA',
          description: 'Get ETA for requested order.',
          requestParams: [
            {
              name: 'RestID',
              type: 'string',
              required: true,
              description: 'Business entity Id',
            },
            {
              name: 'OrderID',
              type: 'string',
              required: true,
              description: 'Order Id',
            },
          ],
          responseParams: [
            {
              name: 'OrderStatus',
              type: 'integer',
              required: true,
              description:
                'Order status (-1: Pending, 0: Delivered, 1: Canceled, 2: Dismissed, 3: AssignedAndWaitingForPickup, 4: BeingDelivered)',
            },
            {
              name: 'RegistrationTime',
              type: 'string',
              required: true,
              description: 'Registration Time (date-time format)',
            },
            {
              name: 'PickupETA',
              type: 'string',
              required: true,
              description: 'Pickup ETA (date-time format)',
            },
            {
              name: 'DropoffETA',
              type: 'string',
              required: true,
              description: 'Drop-off ETA (date-time format)',
            },
            {
              name: 'CourierLocation',
              type: 'object',
              required: false,
              description: 'Assigned courier location',
              children: [
                {
                  name: 'Latitude',
                  type: 'number',
                  required: false,
                  description: 'Latitude coordinate',
                },
                {
                  name: 'Longitude',
                  type: 'number',
                  required: false,
                  description: 'Longitude coordinate',
                },
              ],
            },
          ],
          requestExamples: [
            {
              language: 'json',
              label: 'JSON',
              code: `{
  "RestID": "1-0000574",
  "OrderID": "000000"
}`,
            },
          ],
          responseExamples: [
            {
              language: 'json',
              label: 'JSON',
              code: `{
  "OrderStatus": 3,
  "RegistrationTime": "2021-08-22T11:37:01.753Z",
  "PickupETA": "2021-08-22T12:07:01.753Z",
  "DropoffETA": "2021-08-22T12:27:01.753Z",
  "CourierLocation": {
    "Latitude": 32.085931,
    "Longitude": 34.789543
  }
}`,
            },
          ],
        },
      ],
    },

    // ─── Section 2: Webhook Integration ─────────────────────────────────
    {
      id: 'webhook-integration',
      title: 'Webhook Integration',
      description:
        'DelivApp provides webhook support, allowing clients to receive real-time delivery status updates via HTTP POST requests.',
      baseUrl: '',
      endpoints: [
        {
          id: 'webhook-payload',
          method: 'POST',
          path: 'Your HTTPS endpoint',
          title: 'Webhook Payload',
          description:
            'DelivApp sends a POST request to your configured endpoint whenever order status changes.',
          requestParams: [
            {
              name: 'order_id',
              type: 'string',
              required: true,
              description: 'The order identifier',
            },
            {
              name: 'delivery_status',
              type: 'integer',
              required: true,
              description: 'Delivery status code (see Webhook Statuses)',
            },
            {
              name: 'data',
              type: 'object',
              required: false,
              description: 'Additional delivery data',
              children: [
                {
                  name: 'driver_name',
                  type: 'string',
                  required: false,
                  description: 'Assigned driver name',
                },
                {
                  name: 'phone',
                  type: 'string',
                  required: false,
                  description: 'Assigned driver phone number',
                },
              ],
            },
          ],
          responseParams: [],
          requestExamples: [
            {
              language: 'json',
              label: 'JSON',
              code: `{
  "order_id": "10012",
  "delivery_status": 5,
  "data": {
    "driver_name": "Adam Smith",
    "phone": "0557001020"
  }
}`,
            },
          ],
          responseExamples: [],
          notes: [
            'Ensure your system responds with HTTP 200 to acknowledge receipt.',
            'Provide a valid HTTPS endpoint URL to the DelivApp team to enable webhook integration.',
          ],
        },
      ],
    },

    // ─── Section 3: Bidding API ─────────────────────────────────────────
    {
      id: 'bidding-api',
      title: 'Bidding API',
      description:
        'Endpoints for estimating delivery cost and timing, initiating deliveries through a bidding process, and managing delivery status.',
      baseUrl: 'https://api.delivapp.com/data/api/bid',
      endpoints: [
        // Endpoint 5: Estimate
        {
          id: 'estimate',
          method: 'POST',
          path: '/estimate',
          title: 'Estimate',
          description:
            'Receive rider availability, estimated timing for pickup and drop off. Does not initiate delivery.',
          requestParams: [
            {
              name: 'rest_Id',
              type: 'string',
              required: true,
              description: 'Pickup place Id',
            },
            {
              name: 'pickup_lat',
              type: 'number',
              required: false,
              description: 'Pickup latitude',
            },
            {
              name: 'pickup_lon',
              type: 'number',
              required: false,
              description: 'Pickup longitude',
            },
            {
              name: 'pickup_city',
              type: 'string',
              required: false,
              description: 'Pickup city',
            },
            {
              name: 'pickup_street',
              type: 'string',
              required: false,
              description: 'Pickup street',
            },
            {
              name: 'pickup_notes',
              type: 'string',
              required: false,
              description: 'Notes on pickup location',
            },
            {
              name: 'dropoff_lat',
              type: 'number',
              required: true,
              description: 'Dropoff latitude',
            },
            {
              name: 'dropoff_lon',
              type: 'number',
              required: true,
              description: 'Dropoff longitude',
            },
            {
              name: 'dropoff_city',
              type: 'string',
              required: false,
              description: 'Dropoff city',
            },
            {
              name: 'dropoff_street',
              type: 'string',
              required: false,
              description: 'Dropoff street',
            },
            {
              name: 'dropoff_notes',
              type: 'string',
              required: false,
              description: 'Notes on dropoff location',
            },
            {
              name: 'preparation_time',
              type: 'integer',
              required: true,
              description: 'Preparation time in minutes',
            },
            {
              name: 'tip',
              type: 'integer',
              required: true,
              description: 'Customer tip amount',
            },
          ],
          responseParams: [
            {
              name: 'status',
              type: 'integer',
              required: true,
              description: '1 = success, 0 = failure',
            },
            {
              name: 'error',
              type: 'string',
              required: false,
              description: 'Error description',
            },
            {
              name: 'pickup_estimation_time',
              type: 'integer',
              required: true,
              description: 'Epoch format timestamp',
            },
            {
              name: 'dropoff_estimation_time',
              type: 'integer',
              required: true,
              description: 'Epoch format timestamp',
            },
            {
              name: 'estimation_id',
              type: 'string',
              required: false,
              description: 'Estimation ID (use in MakeDelivery)',
            },
            {
              name: 'price',
              type: 'number',
              required: true,
              description: 'Estimated delivery price',
            },
            {
              name: 'valid_until',
              type: 'integer',
              required: true,
              description: 'Epoch timestamp - offer expiry',
            },
          ],
          requestExamples: [
            {
              language: 'json',
              label: 'JSON',
              code: `{
  "rest_Id": "1-0000574",
  "dropoff_lon": 20.122983,
  "dropoff_lat": 40.232342,
  "preparation_time": 15
}`,
            },
          ],
          responseExamples: [
            {
              language: 'json',
              label: 'JSON',
              code: `{
  "status": 1,
  "pickup_estimation_time": 1629631021,
  "dropoff_estimation_time": 1629632221,
  "estimation_id": "abcd123",
  "price": 25.50,
  "valid_until": 1629631621
}`,
            },
          ],
        },

        // Endpoint 6: Make Delivery
        {
          id: 'make-delivery',
          method: 'POST',
          path: '/makeDelivery',
          title: 'Make Delivery',
          description:
            'Commit to and initiate the delivery process. Carrier will assign a rider.',
          requestParams: [
            {
              name: 'rest_Id',
              type: 'string',
              required: true,
              description: 'Pickup place Id',
            },
            {
              name: 'estimation_id',
              type: 'string',
              required: true,
              description: 'Estimation ID from Estimate',
            },
            {
              name: 'order_id',
              type: 'string',
              required: true,
              description:
                'Your order ID (for reference in status/cancel)',
            },
            {
              name: 'dropoff_contact_phone',
              type: 'string',
              required: false,
              description: 'Customer phone',
            },
            {
              name: 'dropoff_contact_name',
              type: 'string',
              required: false,
              description: 'Customer name',
            },
          ],
          responseParams: [
            {
              name: 'status',
              type: 'integer',
              required: true,
              description: '1 = success, 0 = failure',
            },
            {
              name: 'error',
              type: 'string',
              required: false,
              description: 'Error description',
            },
            {
              name: 'tracking_information',
              type: 'string',
              required: false,
              description: 'Track rider location (link or GPS)',
            },
            {
              name: 'pickup_estimation_time',
              type: 'integer',
              required: true,
              description: 'Epoch format timestamp',
            },
            {
              name: 'dropoff_estimation_time',
              type: 'integer',
              required: true,
              description: 'Epoch format timestamp',
            },
          ],
          requestExamples: [
            {
              language: 'json',
              label: 'JSON',
              code: `{
  "rest_Id": "1-0000574",
  "estimation_id": "abcd123",
  "order_id": "10012",
  "dropoff_contact_phone": "0557001020",
  "dropoff_contact_name": "Adam Smith"
}`,
            },
          ],
          responseExamples: [
            {
              language: 'json',
              label: 'JSON',
              code: `{
  "status": 1,
  "tracking_information": "https://track.delivapp.com/xyz123",
  "pickup_estimation_time": 1629631021,
  "dropoff_estimation_time": 1629632221
}`,
            },
          ],
        },

        // Endpoint 7: Order Status (Bidding)
        {
          id: 'bidding-order-status',
          method: 'POST',
          path: '/status',
          title: 'Order Status',
          description: 'Receive a delivery order status.',
          requestParams: [
            {
              name: 'rest_Id',
              type: 'string',
              required: true,
              description: 'Pickup place Id',
            },
            {
              name: 'order_id',
              type: 'string',
              required: true,
              description: 'Order Id',
            },
          ],
          responseParams: [
            {
              name: 'status',
              type: 'integer',
              required: true,
              description: '1 = success, 0 = failure',
            },
            {
              name: 'error',
              type: 'string',
              required: false,
              description: 'Error description',
            },
            {
              name: 'delivery_status',
              type: 'integer',
              required: true,
              description: 'Current order status from status list (1-8)',
            },
          ],
          requestExamples: [
            {
              language: 'json',
              label: 'JSON',
              code: `{
  "rest_Id": "1-0000574",
  "order_id": "10012"
}`,
            },
          ],
          responseExamples: [
            {
              language: 'json',
              label: 'JSON',
              code: `{
  "status": 1,
  "delivery_status": 5
}`,
            },
          ],
        },

        // Endpoint 8: Cancel Delivery (Bidding)
        {
          id: 'bidding-cancel-delivery',
          method: 'POST',
          path: '/cancelDelivery',
          title: 'Cancel Delivery',
          description: 'Cancel an already requested delivery.',
          requestParams: [
            {
              name: 'rest_Id',
              type: 'string',
              required: true,
              description: 'Pickup place Id',
            },
            {
              name: 'order_id',
              type: 'string',
              required: true,
              description: 'Order Id',
            },
          ],
          responseParams: [
            {
              name: 'status',
              type: 'integer',
              required: true,
              description: '1 = success, 0 = failure',
            },
            {
              name: 'error',
              type: 'string',
              required: false,
              description: 'Error description',
            },
            {
              name: 'delivery_status',
              type: 'integer',
              required: true,
              description: 'Current order status from status list (1-8)',
            },
          ],
          requestExamples: [
            {
              language: 'json',
              label: 'JSON',
              code: `{
  "rest_Id": "1-0000574",
  "order_id": "10012"
}`,
            },
          ],
          responseExamples: [
            {
              language: 'json',
              label: 'JSON',
              code: `{
  "status": 1,
  "delivery_status": 8
}`,
            },
          ],
        },
      ],
    },

    // ─── Section 4: Courier Management API ──────────────────────────────
    {
      id: 'courier-management-api',
      title: 'Courier Management API',
      description:
        'Endpoints for managing courier shifts, including starting and ending shift operations.',
      baseUrl: 'https://api.delivapp.com/data/api',
      endpoints: [
        // Endpoint 9: Start Shift
        {
          id: 'start-shift',
          method: 'POST',
          path: '/delivery/checkin',
          title: 'Start Shift',
          description:
            "Submit information regarding a courier's shift start.",
          requestParams: [
            {
              name: 'RestID',
              type: 'string',
              required: true,
              description: 'Business entity Id',
            },
            {
              name: 'CourierID',
              type: 'string',
              required: true,
              description: 'Courier identifier',
            },
            {
              name: 'CourierName',
              type: 'string',
              required: true,
              description: 'Courier full name',
            },
          ],
          responseParams: [],
          requestExamples: [
            {
              language: 'json',
              label: 'JSON',
              code: `{
  "RestID": "1-0000574",
  "CourierID": "000000",
  "CourierName": "John Smith"
}`,
            },
          ],
          responseExamples: [],
          notes: [
            'Alternative path: /courier/checkin',
          ],
        },

        // Endpoint 10: End Shift
        {
          id: 'end-shift',
          method: 'POST',
          path: '/delivery/checkout',
          title: 'End Shift',
          description:
            'Submit information regarding courier shift end.',
          requestParams: [
            {
              name: 'RestID',
              type: 'string',
              required: true,
              description: 'Business entity Id',
            },
            {
              name: 'CourierID',
              type: 'string',
              required: true,
              description: 'Courier identifier',
            },
          ],
          responseParams: [],
          requestExamples: [
            {
              language: 'json',
              label: 'JSON',
              code: `{
  "RestID": "1-0000574",
  "CourierID": "000000"
}`,
            },
          ],
          responseExamples: [],
        },
      ],
    },

    // ─── Section 5: Depot Management API ────────────────────────────────
    {
      id: 'depot-management-api',
      title: 'Depot Management API',
      description:
        'Endpoints for creating, updating, and deleting permanent pickup locations (depots).',
      baseUrl: 'https://api.delivapp.com/data/api',
      endpoints: [
        // Endpoint 11: Create Depot
        {
          id: 'create-depot',
          method: 'POST',
          path: '/depot',
          title: 'Create Depot',
          description:
            'Create or update a permanent pickup location (depot).',
          requestParams: [
            {
              name: 'RestID',
              type: 'string',
              required: true,
              description: 'Business entity Id',
            },
            {
              name: 'Name',
              type: 'string',
              required: false,
              description: 'Depot name',
            },
            {
              name: 'Phone',
              type: 'string',
              required: false,
              description: 'Depot phone',
            },
            {
              name: 'City',
              type: 'string',
              required: false,
              description: 'Depot city',
            },
            {
              name: 'Street',
              type: 'string',
              required: false,
              description: 'Depot street',
            },
            {
              name: 'Building',
              type: 'string',
              required: false,
              description: 'Depot building number',
            },
            {
              name: 'Apartment',
              type: 'string',
              required: false,
              description: 'Depot apartment',
            },
            {
              name: 'Floor',
              type: 'string',
              required: false,
              description: 'Depot floor',
            },
            {
              name: 'Notes',
              type: 'string',
              required: false,
              description: 'Depot address notes',
            },
            {
              name: 'VerifiedLocation',
              type: 'object',
              required: false,
              description: 'Depot verified geolocation',
              children: [
                {
                  name: 'Latitude',
                  type: 'number',
                  required: true,
                  description: 'Latitude coordinate',
                },
                {
                  name: 'Longitude',
                  type: 'number',
                  required: true,
                  description: 'Longitude coordinate',
                },
              ],
            },
            {
              name: 'ReadinessTime',
              type: 'integer',
              required: true,
              description: 'Default readiness time in minutes',
            },
            {
              name: 'MaxDeliveryTime',
              type: 'integer',
              required: true,
              description: 'Default delivery commitment time in minutes',
            },
          ],
          responseParams: [],
          requestExamples: [
            {
              language: 'json',
              label: 'JSON',
              code: `{
  "RestID": "1-0000574",
  "Name": "Main Depot",
  "Phone": "0541234567",
  "City": "Tel Aviv",
  "Street": "Herzel",
  "Building": "10",
  "VerifiedLocation": {
    "Latitude": 32.0853,
    "Longitude": 34.7818
  },
  "ReadinessTime": 15,
  "MaxDeliveryTime": 45
}`,
            },
          ],
          responseExamples: [],
        },

        // Endpoint 12: Delete Depot
        {
          id: 'delete-depot',
          method: 'DELETE',
          path: '/depot/{restId}',
          title: 'Delete Depot',
          description: 'Delete a depot.',
          requestParams: [],
          responseParams: [],
          requestExamples: [],
          responseExamples: [],
          notes: ['The restId is provided as a URL path parameter'],
        },
      ],
    },
  ],
};

export default API_DOCS_DATA;
