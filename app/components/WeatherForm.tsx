'use client';

import { Input, Button, Form } from 'antd';

interface Props {
  onSearch: (city: string) => void;
  loading: boolean;
}

const WeatherForm: React.FC<Props> = ({ onSearch, loading }) => {
  const [form] = Form.useForm();
  const cityInput = Form.useWatch('city', form);


  const handleSubmit = (values: { city: string }) => {
    onSearch(values?.city);
     form.resetFields();
  };

  return (
    <Form
      form={form}
      onFinish={handleSubmit}
      className="flex gap-2 items-center"
    >
      <Form.Item
        name="city"
        normalize={(value) => value?.trim()}
        rules={[
          { required: true, message: 'Please enter a city' },
        ]}
        className="mb-0 flex-1"
      >
        <Input
          placeholder="Enter city to search weather"
          size="large"
        />
      </Form.Item>

      <Form.Item className="mb-0">
        <Button
          type="primary"
          htmlType="submit"
          loading={loading}
          disabled={!cityInput}
        >
          Search
        </Button>
      </Form.Item>
    </Form>
  );
};

export default WeatherForm;
