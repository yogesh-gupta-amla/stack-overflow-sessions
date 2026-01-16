import React from 'react';
import { Button, Card } from 'antd';
import { HomeOutlined, UserOutlined } from '@ant-design/icons';
import { Provider } from 'react-redux';
import { configureStore, createSlice } from '@reduxjs/toolkit';
import moment from 'moment';

// Simple counter slice as a demonstration
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {},
});

// Simple Redux store
const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
  },
});

const Example: React.FC = () => {
  const currentDate = moment().format('MMMM Do YYYY, h:mm:ss a');

  return (
    <Provider store={store}>
      <div style={{ padding: '20px' }}>
        <Card title="Stack Overflow Sessions - Example Component" style={{ marginBottom: '20px' }}>
          <p>This is an example component demonstrating the installed dependencies:</p>
          <ul>
            <li>React {React.version}</li>
            <li>Ant Design UI Components</li>
            <li>Redux Toolkit for state management</li>
            <li>Moment.js for date formatting</li>
            <li>Ant Design Icons</li>
          </ul>
        </Card>

        <Card title="Demo Features" style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
            <Button type="primary" icon={<HomeOutlined />}>
              Home
            </Button>
            <Button icon={<UserOutlined />}>
              User
            </Button>
          </div>
          <p>Current time: {currentDate}</p>
        </Card>
      </div>
    </Provider>
  );
};

export default Example;
