# 🚛 Green Logistics: AI-Driven Fleet Intelligence

This repository contains the end-to-end data engineering and AI pipeline for the **Green Logistics Pilot**. The solution transforms raw, legacy sensor data and unstructured customer feedback into actionable business intelligence using **Google Cloud Dataform**, **BigQuery**, and **Vertex AI**.

## 📊 Business Impact (Executive Summary)
- **EV Superiority:** Data demonstrates that Electric Vehicles (EVs) outperform Diesel in both financial yield (€4.26/km vs €4.10/km) and customer satisfaction (0.89 sentiment score).
- **AI-Driven Risk Mitigation:** By using LLMs (Gemini 3 Flash) to analyze unstructured customer notes, we identified **Vehicle V-003** as a critical liability despite "healthy" mechanical logs.
- **Operational Strategy:** Recommended immediate redirection of EV assets to the South/East regions to recover brand equity and stabilize customer retention.

## 🏗️ Technical Architecture
The pipeline follows a **Medallion Architecture** to ensure data quality and scalability:
1.  **Staging Layer:** Cleaned and standardized ingestion of legacy CSV data.
2.  **Intermediate Layer:** Data joins and **Vertex AI Enrichment**. Using `gemini-3-flash`, we extract sentiment and operational flags from unstructured text directly within BigQuery.
3.  **Gold Layer:** Materialized reporting tables optimized for high-performance BI visualization.

## 💰 FinOps & Scalability
- **Decoupled AI Processing:** To minimize costs, AI enrichment is performed during the transformation layer only on new records. 
- **Zero-Cost BI Loading:** Looker Studio reads from materialized Gold tables, ensuring that stakeholders can interact with the dashboard without incurring additional AI token costs.
- **Modular Design:** The Dataform project is designed to ingest new telematics sources via "plug-and-play" staging files without affecting downstream business logic.

## 🛠️ Tech Stack
- **Data Warehouse:** Google BigQuery
- **Orchestration & Transformation:** Google Cloud Dataform
- **AI/ML:** Vertex AI (Gemini 3 Flash)
- **Version Control:** GitHub
- **Visualization:** Looker Studio
