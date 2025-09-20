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
        Orchestrates the multi-agent process of generating test cases from text.
        1. Analyzes text to find requirements.
        2. Generates test cases for those requirements.
        3. Maps the generated test cases to compliance standards.
        """
        print("Orchestrator: Starting analysis...")
        requirements = self.analysis_agent.analyze(text)
        if not requirements:
            return []

        # The generation agent expects a dictionary, so we convert the list.
        requirements_dict = {req: {} for req in requirements}

        print("Orchestrator: Starting test case generation...")
        test_cases = self.generation_agent.generate_test_cases(requirements_dict)
        if not test_cases:
            return []

        print("Orchestrator: Starting compliance mapping...")
        final_test_cases = self.compliance_agent.map_compliance(test_cases, regulations)
        
        print("Orchestrator: Process complete.")
        return final_test_cases
