import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import Companies from './Companies';

// Mock module API
vi.mock('../api', () => ({
  __esModule: true,
  default: {
    get: vi.fn().mockResolvedValue({ data: [] }),
    post: vi.fn().mockResolvedValue({ data: {} }),
    delete: vi.fn().mockResolvedValue({ data: {} })
  }
}));

describe('Companies Component UI', () => {
  it('renders the header and instant search input correctly', () => {
    render(<BrowserRouter><Companies /></BrowserRouter>);
    expect(screen.getByText('Doanh Nghiệp')).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Tìm kiếm nhanh tên doanh nghiệp/i)).toBeInTheDocument();
  });

  it('opens Add Company modal when button is clicked', () => {
    render(<BrowserRouter><Companies /></BrowserRouter>);
    const addBtn = screen.getByText('Thêm Doanh Nghiệp');
    fireEvent.click(addBtn);
    expect(screen.getByText('Thêm Doanh Nghiệp Mới')).toBeInTheDocument();
    expect(screen.getByText('Tên doanh nghiệp (*)')).toBeInTheDocument();
  });
});
