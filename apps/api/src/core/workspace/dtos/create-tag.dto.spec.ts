import { CreateTagDto } from './create-tag.dto';

describe('CreateTagDto', () => {
  it('should allow assigning required fields', () => {
    const dto = new CreateTagDto();
    dto.workspaceId = 'workspace-1';
    dto.name = 'backend';

    expect(dto.workspaceId).toBe('workspace-1');
    expect(dto.name).toBe('backend');
  });
});
