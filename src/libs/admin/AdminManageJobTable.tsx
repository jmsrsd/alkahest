import DeleteIcon from '@mui/icons-material/Delete';
import FilterListIcon from '@mui/icons-material/FilterList';
import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';
import IconButton from '@mui/material/IconButton';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Toolbar from '@mui/material/Toolbar';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import { visuallyHidden } from '@mui/utils';
import dayjs from 'dayjs';
import * as React from 'react';

interface Data {
  fullName: string;
  emailAddress: string;
  phoneNumbers: string;
  dateOfBirth: number;
  domicile: string;
  gender: string;
  linkLinkedin: string;
}

function createData(
  fullName: string,
  emailAddress: string,
  phoneNumbers: string,
  dateOfBirth: number,
  domicile: string,
  gender: string,
  linkLinkedin: string,
): Data {
  return {
    fullName: fullName,
    emailAddress,
    phoneNumbers,
    dateOfBirth,
    domicile,
    gender,
    linkLinkedin,
  };
}

const rows = [
  createData(
    'John Doe',
    'john.doe@example.com',
    '123-456-7890',
    dayjs('1990-01-15').valueOf(),
    'Jakarta',
    'Male',
    'https://linkedin.com/in/johndoe',
  ),
  createData(
    'Jane Smith',
    'jane.smith@example.com',
    '098-765-4321',
    dayjs('1985-05-20').valueOf(),
    'Surabaya',
    'Female',
    'https://linkedin.com/in/janesmith',
  ),
  createData(
    'Peter Jones',
    'peter.jones@example.com',
    '555-123-4567',
    dayjs('1992-11-01').valueOf(),
    'Bandung',
    'Male',
    'https://linkedin.com/in/peterjones',
  ),
  createData(
    'Alice Brown',
    'alice.brown@example.com',
    '111-222-3333',
    dayjs('1988-03-10').valueOf(),
    'Medan',
    'Female',
    'https://linkedin.com/in/alicebrown',
  ),
  createData(
    'Robert Davis',
    'robert.davis@example.com',
    '444-555-6666',
    dayjs('1995-07-25').valueOf(),
    'Semarang',
    'Male',
    'https://linkedin.com/in/robertdavis',
  ),
  createData(
    'Emily White',
    'emily.white@example.com',
    '777-888-9999',
    dayjs('1993-09-03').valueOf(),
    'Yogyakarta',
    'Female',
    'https://linkedin.com/in/emilywhite',
  ),
  createData(
    'Michael Green',
    'michael.green@example.com',
    '222-333-4444',
    dayjs('1980-12-12').valueOf(),
    'Palembang',
    'Male',
    'https://linkedin.com/in/michaelgreen',
  ),
  createData(
    'Sarah Black',
    'sarah.black@example.com',
    '666-777-8888',
    dayjs('1998-02-28').valueOf(),
    'Makassar',
    'Female',
    'https://linkedin.com/in/sarahblack',
  ),
  createData(
    'David Lee',
    'david.lee@example.com',
    '999-000-1111',
    dayjs('1983-06-18').valueOf(),
    'Denpasar',
    'Male',
    'https://linkedin.com/in/davidlee',
  ),
  createData(
    'Laura King',
    'laura.king@example.com',
    '333-444-5555',
    dayjs('1991-04-05').valueOf(),
    'Padang',
    'Female',
    'https://linkedin.com/in/lauraking',
  ),
  createData(
    'James Wright',
    'james.wright@example.com',
    '888-999-0000',
    dayjs('1987-08-08').valueOf(),
    'Malang',
    'Male',
    'https://linkedin.com/in/jameswright',
  ),
  createData(
    'Sophia Turner',
    'sophia.turner@example.com',
    '000-111-2222',
    dayjs('1994-10-10').valueOf(),
    'Pekanbaru',
    'Female',
    'https://linkedin.com/in/sophiaturner',
  ),
  createData(
    'Daniel Hill',
    'daniel.hill@example.com',
    '777-000-3333',
    dayjs('1982-01-22').valueOf(),
    'Bogor',
    'Male',
    'https://linkedin.com/in/danielhill',
  ),
];

function descendingComparator<T>(a: T, b: T, orderBy: keyof T) {
  if (b[orderBy] < a[orderBy]) {
    return -1;
  }
  if (b[orderBy] > a[orderBy]) {
    return 1;
  }
  return 0;
}

type Order = 'asc' | 'desc';

function getComparator<Key extends keyof any>(
  order: Order,
  orderBy: Key,
): (
  a: { [key in Key]: number | string },
  b: { [key in Key]: number | string },
) => number {
  return order === 'desc'
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy);
}

interface HeadCell {
  disablePadding: boolean;
  id: keyof Data;
  label: string;
  numeric: boolean;
}

const headCells: readonly HeadCell[] = [
  {
    id: 'fullName',
    numeric: false,
    disablePadding: true,
    label: 'Nama Lengkap',
  },
  {
    id: 'emailAddress',
    numeric: false,
    disablePadding: false,
    label: 'Email Address',
  },
  {
    id: 'phoneNumbers',
    numeric: false,
    disablePadding: false,
    label: 'Phone Number',
  },
  {
    id: 'dateOfBirth',
    numeric: false,
    disablePadding: false,
    label: 'Date of Birth',
  },
  {
    id: 'domicile',
    numeric: false,
    disablePadding: false,
    label: 'Domicile',
  },
  {
    id: 'gender',
    numeric: false,
    disablePadding: false,
    label: 'Gender',
  },
  {
    id: 'linkLinkedin',
    numeric: false,
    disablePadding: false,
    label: 'LinkedIn Profile',
  },
];

interface EnhancedTableProps {
  numSelected: number;
  onRequestSort: (
    event: React.MouseEvent<unknown>,
    property: keyof Data,
  ) => void;
  onSelectAllClick: (event: React.ChangeEvent<HTMLInputElement>) => void;
  order: Order;
  orderBy: string;
  rowCount: number;
}

function EnhancedTableHead(props: EnhancedTableProps) {
  const {
    onSelectAllClick,
    order,
    orderBy,
    numSelected,
    rowCount,
    onRequestSort,
  } = props;
  const createSortHandler =
    (property: keyof Data) => (event: React.MouseEvent<unknown>) => {
      onRequestSort(event, property);
    };

  return (
    <TableHead>
      <TableRow>
        <TableCell padding="checkbox">
          <Checkbox
            color="primary"
            indeterminate={numSelected > 0 && numSelected < rowCount}
            checked={rowCount > 0 && numSelected === rowCount}
            onChange={onSelectAllClick}
            inputProps={{
              'aria-label': 'select all desserts',
            }}
          />
        </TableCell>
        {headCells.map((headCell) => (
          <TableCell
            key={headCell.id}
            align={headCell.numeric ? 'right' : 'left'}
            padding={headCell.disablePadding ? 'none' : 'normal'}
            sortDirection={orderBy === headCell.id ? order : false}
          >
            <TableSortLabel
              active={orderBy === headCell.id}
              direction={orderBy === headCell.id ? order : 'asc'}
              onClick={createSortHandler(headCell.id)}
            >
              {headCell.label}
              {orderBy === headCell.id ? (
                <Box component="span" sx={visuallyHidden}>
                  {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                </Box>
              ) : null}
            </TableSortLabel>
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}
interface EnhancedTableToolbarProps {
  numSelected: number;
}
function EnhancedTableToolbar(props: EnhancedTableToolbarProps) {
  const { numSelected } = props;
  return (
    <Toolbar
      sx={[
        {
          pl: { sm: 2 },
          pr: { xs: 1, sm: 1 },
        },
        numSelected > 0 && {
          bgcolor: (theme) =>
            alpha(
              theme.palette.primary.main,
              theme.palette.action.activatedOpacity,
            ),
        },
      ]}
    >
      {numSelected > 0 ? (
        <Typography
          sx={{ flex: '1 1 100%' }}
          color="inherit"
          variant="subtitle1"
          component="div"
        >
          {numSelected} selected
        </Typography>
      ) : (
        <Typography
          sx={{ flex: '1 1 100%' }}
          variant="h6"
          id="tableTitle"
          component="div"
        >
          Manage Job Applications
        </Typography>
      )}
      {numSelected > 0 ? (
        <Tooltip title="Delete">
          <IconButton>
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      ) : (
        <Tooltip title="Filter list">
          <IconButton>
            <FilterListIcon />
          </IconButton>
        </Tooltip>
      )}
    </Toolbar>
  );
}
export default function AdminManageJobTable() {
  const [order, setOrder] = React.useState<Order>('asc');
  const [orderBy, setOrderBy] = React.useState<keyof Data>('fullName');
  const [selected, setSelected] = React.useState<readonly string[]>([]);
  const [dense, setDense] = React.useState(false);

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: keyof Data,
  ) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleSelectAllClick = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      const newSelected = rows.map((n) => n.emailAddress);
      setSelected(newSelected);
      return;
    }
    setSelected([]);
  };

  const handleClick = (event: React.MouseEvent<unknown>, email: string) => {
    const selectedIndex = selected.indexOf(email);
    let newSelected: readonly string[] = [];

    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selected, email);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selected.slice(1));
    } else if (selectedIndex === selected.length - 1) {
      newSelected = newSelected.concat(selected.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selected.slice(0, selectedIndex),
        selected.slice(selectedIndex + 1),
      );
    }
    setSelected(newSelected);
  };

  const handleChangeDense = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDense(event.target.checked);
  };

  const visibleRows = React.useMemo(
    () => [...rows].sort(getComparator(order, orderBy)),
    [order, orderBy],
  );

  return (
    <Box sx={{ width: '100%' }}>
      <Paper sx={{ width: '100%', mb: 2 }}>
        {/* <EnhancedTableToolbar numSelected={selected.length} /> */}
        <TableContainer className="h-[calc(100vh-18rem)]">
          <Table
            sx={{ minWidth: 750 }}
            aria-labelledby="tableTitle"
            size={dense ? 'small' : 'medium'}
            stickyHeader
          >
            <EnhancedTableHead
              numSelected={selected.length}
              order={order}
              orderBy={orderBy}
              onSelectAllClick={handleSelectAllClick}
              onRequestSort={handleRequestSort}
              rowCount={rows.length}
            />
            <TableBody>
              {visibleRows.map((row, index) => {
                const isItemSelected = selected.includes(row.emailAddress);
                const labelId = `enhanced-table-checkbox-${index}`;

                return (
                  <TableRow
                    hover
                    onClick={(event) => handleClick(event, row.emailAddress)}
                    role="checkbox"
                    aria-checked={isItemSelected}
                    tabIndex={-1}
                    key={row.emailAddress}
                    selected={isItemSelected}
                    sx={{ cursor: 'pointer' }}
                  >
                    <TableCell padding="checkbox">
                      <Checkbox
                        color="primary"
                        checked={isItemSelected}
                        inputProps={{
                          'aria-labelledby': labelId,
                        }}
                      />
                    </TableCell>
                    <TableCell
                      component="th"
                      id={labelId}
                      scope="row"
                      padding="none"
                    >
                      {row.fullName}
                    </TableCell>
                    <TableCell align="left">{row.emailAddress}</TableCell>
                    <TableCell align="left">{row.phoneNumbers}</TableCell>
                    <TableCell align="left">
                      {dayjs(row.dateOfBirth).format('D MMMM YYYY')}
                    </TableCell>
                    <TableCell align="left">{row.domicile}</TableCell>
                    <TableCell align="left">{row.gender}</TableCell>
                    <TableCell align="left">{row.linkLinkedin}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
}
