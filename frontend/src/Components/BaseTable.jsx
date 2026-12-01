// A base component for a page with a DataGrid table from Material UI
// with an optional column for buttons to interact with the rows
// this gets used in some pages, and used as a starting point for EditDeleteTable


import React from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Paper } from "@mui/material";
import { useGridApiRef } from "@mui/x-data-grid";
import { useLanguage } from "../Context/LanguageContext";



const BaseTable = ({ columns, rows, actionButtons }) => {
	const { t } = useLanguage();
	const apiRef = useGridApiRef();
	const [isLoading, setIsLoading] = React.useState(false);

	React.useEffect(() => {
		setIsLoading(true);
		const timeoutId = setTimeout(() => {
			
			setIsLoading(false);
			setTimeout(() => {
				apiRef.current.autosizeColumns({ includeOutliers: false, includeHeaders: true });
			}, 200)

		}, 1000);
		return () => {
			clearInterval(timeoutId);
		};
	}, [apiRef]);


	// Conditionally add the actions column if actionButtons is provided
	const modifiedColumns = [
		...columns,
		// an extra columns with buttons that you can use to interact with that row (edit, delete, unlock that account, etc.)
		...(actionButtons
			? [
					{
						field: "actions",
						headerName: t("actions"),
						width: 100,
						sortable: false,
						renderCell: (params) => (
							<>
								{actionButtons(params.row)}
							</>
						),
					},
			  ]
			: []), // No column with buttons if not provided
	];

	return (
		<Paper elevation={2} sx={{ height: "78vh", width: "100%", borderRadius: 3, overflow: "hidden" }}>
		<DataGrid
			rows={rows}
			columns={modifiedColumns}
			pageSizeOptions={[5, 10, 25]}
			initialState={{
				pagination: { paginationModel: { pageSize: 10 } },
			}}
			sx={(theme) => ({
				border: 0,
				color: theme.palette.text.primary,
				"& .MuiDataGrid-columnHeaders": {
					fontWeight: 700,
					backgroundColor: theme.palette.mode === "dark" ? "#1e293b" : "#f1f5f9",
					color: theme.palette.text.primary,
					borderBottom: `1px solid ${theme.palette.divider}`,
				},
				"& .MuiDataGrid-columnHeaderTitle": {
					fontWeight: 700,
				},
				"& .MuiDataGrid-cell": {
					display: "flex",
					alignItems: "center",
					gap: "4px",
					borderColor: theme.palette.divider,
				},
				"& .MuiDataGrid-row:hover": {
					backgroundColor: theme.palette.action.hover,
				},
				"& .MuiDataGrid-footerContainer": {
					borderTop: `1px solid ${theme.palette.divider}`,
				},
			})}
			apiRef={apiRef}
			loading={isLoading}
		/>
		</Paper>
	);
};

export default BaseTable;
