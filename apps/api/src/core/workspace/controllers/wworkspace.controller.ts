import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';

@Controller('workspaces')
export class WWorkspaceController {
  @Get()
  async findAll() {}

  @Get(':id')
  async findOne(@Param('id') _id: string) {}

  @Post()
  async create(@Body() _body: unknown) {}

  @Put(':id')
  async update(@Param('id') _id: string, @Body() _body: unknown) {}

  @Delete(':id')
  async remove(@Param('id') _id: string) {}
}
