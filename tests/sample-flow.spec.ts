// spec: .ordino/stories/sample-flow.story.md
import { test } from '@config/page.config';
import { sampleFlowExpected as expected } from '@config/page-loader';

test.describe('GrubCENTER - Sample Flow', () => {
  // scenario: Recorded Sample Flow
  test('[AC-1] should complete recorded sample flow', async ({ sampleFlowPage }) => {
    await sampleFlowPage.step_navigate();
    await sampleFlowPage.step_sign_in(process.env.SAMPLE_FLOW_EMAIL!, process.env.SAMPLE_FLOW_PASSWORD!);
    await sampleFlowPage.step_open_recorded_home();
    await sampleFlowPage.verify_welcome_dashboard_visible(expected.welcomeText);
  });
});
