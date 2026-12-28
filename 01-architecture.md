

# HALLRIDE — SYSTEM ARCHITECTURE

**Project:** HallRide  
**Team Repository:** Larp-Squad  
**Assigned Role:** Member One

## 1. Architectural Layer and Style

HallRide is a campus shuttle management platform designed to make transportation within Babcock University easier and more organised. It connects students who need transportation with available shuttle drivers while providing administrators with tools to monitor and manage shuttle operations.

To achieve this, HallRide will adopt a **Modular Monolithic Architecture with a Layered Design**.

This approach allows the application to run as one main system while keeping its different functions separated into organised modules. It also makes the system easier to develop, maintain and improve as new features are introduced.

The architecture will consist of five main layers:

1. **Presentation Layer:** Handles the interfaces used by students, drivers and administrators.
2. **Controller Layer:** Receives requests from the frontend and directs them to the appropriate backend component.
3. **Business Logic Layer:** Handles the main operations of the system, including ride requests, queue management and shuttle dispatch.
4. **Data Access Layer:** Handles communication between the application and the databases.
5. **Data Storage Layer:** Stores system information using the selected database technologies.

## 2. Backend Components

The backend will contain the following components:

| Component | Responsibility |
|---|---|
| Authentication | Manages login and access control. |
| User Management | Manages student, driver and administrator accounts. |
| Ride Request | Processes student transportation requests. |
| Queue Management | Organises passengers waiting for shuttles. |
| Dispatch Management | Handles shuttle assignments and dispatch decisions. |
| Vehicle Tracking | Manages vehicle location updates. |
| Route Management | Manages shuttle routes and schedules. |
| Notification | Sends updates and alerts to users. |
| Feedback | Collects passenger feedback. |
| Analytics | Provides transportation reports and statistics. |

Each component will handle a specific responsibility while communicating with other components when necessary.

## 3. Technology Selection and Justification

The following technologies are proposed for developing HallRide:

| Technology | Purpose | Reason for Selection |
|---|---|---|
| React | Frontend | Supports reusable and interactive user interfaces. |
| Node.js | Backend | Supports efficient handling of multiple application requests. |
| Express.js | Backend framework | Simplifies API development and request handling. |
| PostgreSQL | Database | Stores structured system information reliably. |
| Redis | Temporary data storage | Supports frequently changing information such as queues and live locations. |
| REST API | Communication | Connects the frontend to backend services. |
| WebSockets | Real-time communication | Supports live vehicle and queue updates. |
| Leaflet / OpenStreetMap | Mapping | Displays shuttle routes and vehicle locations. |

The proposed technologies were selected based on the main requirements of HallRide, with consideration for performance, maintainability and the need to support real-time transportation updates.

