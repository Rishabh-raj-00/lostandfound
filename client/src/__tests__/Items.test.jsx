import { render, screen, waitFor } from '@testing-library/react';
import Items from '../pages/Items';
import * as api from '../api';
import React from 'react';

jest.mock('../api');

describe('Items Page', () => {
  afterEach(() => jest.clearAllMocks());

  it('renders loading spinner initially', () => {
    render(<Items />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('renders items after fetch', async () => {
    api.default.get.mockResolvedValueOnce({ data: [
      { _id: '1', title: 'Lost Phone', description: 'Black iPhone', status: 'lost', category: 'Electronics', city: 'Delhi', postedBy: { _id: 'u1', name: 'User1' } }
    ] });
    render(<Items />);
    await waitFor(() => expect(screen.getByText('Lost Phone')).toBeInTheDocument());
  });

  it('shows error UI on fetch failure', async () => {
    api.default.get.mockRejectedValueOnce(new Error('Network Error'));
    render(<Items />);
    await waitFor(() => expect(screen.getByText(/failed to load items/i)).toBeInTheDocument());
    expect(screen.getByRole('button', { name: /retry/i })).toBeInTheDocument();
  });
});
