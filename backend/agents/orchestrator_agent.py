from .requirements_analysis_agent import RequirementsAnalysisAgent
from .regulatory_compliance_agent import RegulatoryComplianceAgent
from .test_case_generation_agent import TestCaseGenerationAgent
from .toolchain_integration_agent import ToolchainIntegrationAgent

class OrchestratorAgent:
    def __init__(self):
        self.analysis_agent = RequirementsAnalysisAgent()
        self.compliance_agent = RegulatoryComplianceAgent()
        self.generation_agent = TestCaseGenerationAgent()
        self.integration_agent = ToolchainIntegrationAgent()

    def generate_test_cases_from_text(self, text: str, regulations: list[str]) -> list[dict]:
        """
        Orchestrates the process of generating test cases from text.
        """
        requirements = self.analysis_agent.analyze(text)
        enriched_requirements = self.compliance_agent.enrich_with_compliance(requirements, regulations)
        test_cases = self.generation_agent.generate_test_cases(enriched_requirements)
        return test_cases
