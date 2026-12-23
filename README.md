# 🚀 **DevOps Project: Book My Show App Deployment**  

Welcome to the **Book My Show App Deployment** project! This project demonstrates how to deploy a **Book My Show-clone application** using modern DevOps tools and practices, following a **DevSecOps** approach.  

---
# Book My Show : DevSecOps CI/CD Pipeline

A React clone of BookMyShow, built, scanned, containerised and deployed to AWS EC2 with Jenkins, and monitored with Prometheus and Grafana.

![Application home page](docs/screenshots/app-home.png)



## Contents
- [Architecture](#architecture)
- [Tech stack](#tech-stack)
- [Repository structure](#repository-structure)
- [Run locally](#run-locally)
- [AWS setup](#aws-setup)
- [CI/CD pipeline](#cicd-pipeline)
- [Monitoring](#monitoring)

Tools used in this project

Git & GitHub	     Source code management
Jenkins	          CI/CD automation
JDK 21	           Java runtime for tooling
Node.js 26	       Application environment
SonarQube        	Code quality analysis
Trivy	            Security and vulnerability scanning
Docker           	Application containerization
Docker Hub       	Docker image repository
AWS               EC2	Application hosting
Prometheus       	Monitoring and metrics collection
Grafana	          Metrics visualization and dashboards
Email Extension  	Build notifications and report delivery

## Architecture
## 🚀 DevSecOps Architecture – Book My Show

### Architecture Diagram

The following architecture represents the end-to-end CI/CD, security scanning, deployment, and monitoring workflow implemented for the Book My Show application.

```mermaid
flowchart TD
    A["GitHub<br/>Source Code Repository"] --> B["Jenkins<br/>CI/CD Pipeline"]

    B --> C["SonarQube<br/>Code Quality Analysis"]
    B --> D["Trivy FS Scan<br/>Security Scanning"]

    C --> E["Docker Build<br/>Containerization"]
    D --> E

    E --> F["Trivy Image Scan<br/>Image Vulnerability Scanning"]
    F --> G["Docker Hub<br/>Image Registry"]

    G --> H["AWS EC2<br/>Application Deployment"]

    H --> I["Docker Container<br/>Running Application"]

    H --> J["Prometheus<br/>Metrics Collection"]
    J --> K["Grafana<br/>Monitoring Dashboards"]

    B --> L["Email Notifications<br/>Build Status & Trivy Reports"]
```

### 🔄 DevOps Workflow

1. **GitHub:** Maintains application source code and acts as the central version control repository.
2. **Jenkins:** Automates the complete CI/CD pipeline.
3. **SonarQube:** Performs static code analysis to identify bugs, vulnerabilities, and code smells.
4. **Trivy FS Scan:** Scans application source files and dependencies for vulnerabilities, secrets, and misconfigurations.
5. **Docker:** Builds and containerizes the application.
6. **Trivy Image Scan:** Scans the generated Docker image for security vulnerabilities.
7. **Docker Hub:** Stores and manages Docker images.
8. **AWS EC2:** Hosts the application using Docker containers.
9. **Prometheus:** Collects infrastructure and application monitoring metrics.
10. **Grafana:** Visualizes Prometheus metrics through interactive monitoring dashboards.
11. **Email Extension:** Sends Jenkins build notifications and security reports through email.

### 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Git & GitHub | Source Code Management |
| Jenkins | CI/CD Automation |
| JDK 21 | Java Runtime |
| Node.js 26 | Application Environment |
| SonarQube | Code Quality Analysis |
| Trivy | Security & Vulnerability Scanning |
| Docker | Containerization |
| Docker Hub | Image Registry |
| AWS EC2 | Application Hosting |
| Prometheus | Metrics Collection |
| Grafana | Monitoring & Visualization |
| Email Extension | Build Notifications |


## Tech stack

| Area | Tools |
|---|---|
| Frontend | React 17, Redux, React Router, Material UI, Ant Design |
| CI/CD | Jenkins |
| Quality and security | SonarQube, Trivy  |
| Containers | Docker, Docker Hub |
| Cloud | AWS EC2 (ap-south-1) |
| Monitoring | Prometheus, Grafana |

## Repository structure

```
.
├── bookmyshow-app/        # React frontend
│   ├── src/Pages/         # Home, movie, booking, summary, payment, login
│   ├── src/Components/    # UI components, including seat selection
│   ├── src/Redux/         # State and API calls
│   └── Dockerfile
├── Jenkinsfile1           # Pipeline that deploys to a Docker container
└── BMS-Document.txt       # Original setup notes
```

## Run locally

```bash
git clone https://github.com/Ajinkya504/Book-My-Show.git
cd Book-My-Show
docker build -t bms ./bookmyshow-app
docker run -d --name bms -p 3000:3000 bms
```
Open `http://localhost:3000`.

![Running containers](docs/screenshots/containers.png)

## AWS setup

| Server | Instance type | Runs |
|---|---|---|
| BMS-SERVER | m7i-flex.large (Elastic IP) | Jenkins, SonarQube, Trivy, Docker, app |
| Monitoring-Server | c7i-flex.large | Prometheus, Node Exporter, Grafana |

![EC2 instances](docs/screenshots/ec2-instances.png)

Open only the ports you need, and restrict admin ports to your own IP.

| Server | Inbound ports |
|---|---|
| BMS-SERVER | 22 (SSH), 3000 (app), 8080 (Jenkins), 9000 (SonarQube) |
| Monitoring-Server | 22 (SSH), 3000 (Grafana), 9090 (Prometheus), 9100 (Node Exporter) |

Start SonarQube with:
```bash
docker run -d --name sonar -p 9000:9000 sonarqube:lts-community
```

## CI/CD pipeline

### Jenkins configuration
| Item | Name used |
|---|---|
| JDK / NodeJS tools | `jdk21`, `node26` |
| SonarQube scanner / server | `sonar-scanner`, `sonar-server` |
| Credentials | `Sonar-token`, `docker`, Gmail app password |
| Dependency-Check installation | `DP-Check` |
| Email | `smtp.gmail.com`, port 465, SSL |

### Stages
1. Clean the workspace and check out the code.
2. Analyse the code with SonarQube.
3. Install npm dependencies.
4. Scan the files with Trivy.
5. Build the Docker image.
6. Scan the image with Trivy.
7. Push the image to Docker Hub.
8. Deploy the container on port 3000.
9. Email the result with scan reports and logs.

These are the stages of the running Jenkins job. 

![Jenkins stage view](docs/screenshots/jenkins-pipeline.png)

### Code quality
SonarQube results from 22 December 2026:

| Bugs | Vulnerabilities | Security hotspots | Code smells | Coverage | Duplication |
|---|---|---|---|---|---|
| 18 | 0 | 3 | 116 | 0.0% | 1.4% |

![SonarQube dashboard](docs/screenshots/sonarqube.png)

### Image registry
The image is published as `iamajinkya05/bms:latest`.

![Docker Hub repository](docs/screenshots/dockerhub.png)

### Notifications
Jenkins sends an email automatically after every pipeline run.
A success email confirms that the pipeline completed and gives the project name and build number.
A failure email shows the failed status, build number and build URL.
![Build emails](docs/screenshots/email-alerts.png)

## Monitoring

Install the **Prometheus metrics** plugin in Jenkins, then add these jobs under `scrape_configs` in `prometheus.yml`:

```yaml
  - job_name: 'node_exporter'
    static_configs:
      - targets: ['<monitoring-server-ip>:9100']

  - job_name: 'jenkins'
    metrics_path: '/prometheus'
    static_configs:
      - targets: ['<jenkins-server-ip>:8080']
```

![Prometheus targets](docs/screenshots/prometheus-targets.png)

In Grafana, add Prometheus as a data source and import a Jenkins dashboard.

![Grafana Jenkins dashboard](docs/screenshots/grafana-jenkins.png)

