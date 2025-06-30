import Avatar from '@mui/material/Avatar';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import React from 'react';
import { Virtuoso } from 'react-virtuoso';

import Layout from './Layout';

export type TaskPageProps = {};

function Row(props: { className?: string; children?: React.ReactNode }) {
  const { className = '', children } = props;

  return (
    <div
      className={`${className} flex flex-row gap-1 items-center overflow-hidden`}
    >
      {children}
    </div>
  );
}

type TileProps = {
  priority: number;
  status: number;
  date: {
    created: string;
    updated?: string;
    deleted?: string;
  };
  title: string;
  milestones?: TileProps[];
};

function Tile(props: TileProps) {
  const { priority, status, date, title, milestones } = props;

  const priorityLabel = React.useMemo(() => {
    switch (priority) {
      case 1:
        return `Low`;
      case 2:
        return `Medium`;
      case 3:
        return `High`;
      default:
        return `N/A`;
    }
  }, [priority]);

  const statusLabel = React.useMemo(() => {
    switch (status) {
      case 1:
        return `Todo`;
      case 2:
        return `Doing`;
      case 3:
        return `Done`;
      default:
        return `N/A`;
    }
  }, [status]);

  const createdLabel = React.useMemo(() => {
    const [year, month, day] = date.created.split('-').map((e) => +e);

    return new Date(year, month - 1, day).toLocaleDateString();
  }, [date.created]);

  const modifiedLabel = React.useMemo(() => {
    const selected = date.deleted ?? date.updated ?? date.created;

    const [year, month, day] = selected.split('-').map((e) => +e);

    return new Date(year, month - 1, day).toLocaleDateString();
  }, [...Object.values(date)]);

  return (
    <Card className="w-80 p-3 flex flex-col gap-5">
      <Row>
        <Chip className="px-3" label={priorityLabel} />
        <Chip className="px-3" label={statusLabel} />
        <div className="w-full truncate text-right text-sm">{createdLabel}</div>
      </Row>
      <Row className="gap-5">
        <div className="flex flex-col items-start overflow-hidden gap-1">
          <div className="w-full truncate font-medium">{title}</div>
          <LinearProgress
            className="flex flex-none w-full"
            variant="determinate"
            value={69}
          />
        </div>
        <Avatar className="min-w-[40px] flex flex-none">JR</Avatar>
      </Row>
      <Row>
        {/* <Chip className="px-3" label={`High`} /> */}
        {/* <Chip className="px-3" label={`Ongoing`} /> */}
        <div className="text-sm">{`#4321`}</div>
        <div className="w-full truncate text-right text-sm">
          {modifiedLabel}
        </div>
      </Row>
    </Card>
  );
}

export default function TaskPage(props: TaskPageProps) {
  const tileProps: TileProps = {
    priority: 3,
    status: 2,
    title:
      'Lorem Ipsum of Marketing Campaign of Divison of The Company of ACME',
    date: {
      created: '2025-06-25',
      updated: '2025-06-27',
      deleted: undefined,
    },
  };
  return (
    <Layout>
      <div className="w-full h-screen flex flex-col items-center justify-center">
        <Virtuoso
          className="w-full"
          totalCount={100}
          itemContent={(index) => {
            return (
              <div className={`w-full flex flex-row justify-center pt-3`}>
                <Tile key={index} {...tileProps} />
              </div>
            );
          }}
        />
      </div>
    </Layout>
  );
}
