'use client';

import React, { useState, useMemo } from 'react';
import { 
  Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, 
  Typography, Avatar, IconButton, Paper, Checkbox, FormControlLabel, 
  TextField, InputAdornment, Button, TableContainer, Table, TableHead, 
  TableRow, TableCell, TableBody, Tooltip, ClickAwayListener
} from '@mui/material';
import { 
  ReceiptLong, Article, Group, Settings, Inventory, Contacts, Lock, 
  GridView, NotificationsNone, DarkModeOutlined, WbSunnyOutlined, Tune, 
  CalendarMonthOutlined, ChevronLeft, ChevronRight, Search, FileDownload, 
  LocalPrintshop, Code, PictureAsPdf, Email, ReportProblem, Menu
} from '@mui/icons-material';

export default function ConsolaSIFENUltraPremium() {
  // ==================== ESTADOS DE CONTROL PRINCIPAL ====================
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarAbierto, setSidebarAbierto] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [paginaActual, setPaginaActual] = useState(1);
  const registrosPorPagina = 20;

  // ESTADOS DE FILTROS AVANZADOS SIFEN
  const [fechaDesde, setFechaDesde] = useState(new Date(2026, 5, 1)); // 01-Junio-2026
  const [fechaHasta, setFechaHasta] = useState(new Date(2026, 5, 30)); // 30-Junio-2026
  const [abrirCalDesde, setAbrirCalDesde] = useState(false);
  const [abrirCalHasta, setAbrirCalHasta] = useState(false);

  const [filtrosTipo, setFiltrosTipo] = useState({
    'Factura': true,
    'Autofactura': true,
    'Nota de Crédito': true,
    'Nota de Débito': true,
    'Nota de Remisión': true
  });

  const [filtrosEstado, setFiltrosEstado] = useState({
    'Aprobados': true,
    'Pendientes': true,
    'Rechazados': true
  });

  // ==================== PALETA DE COLORES DINÁMICA (UX PREMIUM) ====================
  const themeBg = darkMode ? '#0f172a' : '#f8fafc';
  const themeCardBg = darkMode ? '#1e293b' : '#ffffff';
  const themeBorder = darkMode ? '#334155' : '#e2e8f0';
  const themeText = darkMode ? '#f8fafc' : '#0f172a';
  const themeTextMuted = darkMode ? '#94a3b8' : '#64748b';
  const themeInputBg = darkMode ? '#151f32' : '#f1f5f9';
  const widthMenuDinamico = sidebarAbierto ? 280 : 0;

  // ==================== SET DE DATOS REALES: 50 REGISTROS SIFEN PARAGUAY ====================
  const comprobantes = [
    { id: 1, cdc: '01800155444300100100025111202606181', numero: '001-001-0002511', tipo: 'Factura', ruc: '80015782-4', cliente: 'COOPERATIVA MULTIACTIVA NEULAND LIMITADA', fechaObj: new Date(2026, 5, 18), estado: 'Aprobado', monto: '14,250,000', firma: 'SHA-256/SET' },
    { id: 2, cdc: '01800123456300100200025121202606182', numero: '001-001-0002512', tipo: 'Factura', ruc: '80012455-9', cliente: 'IMPORTADORA Y EXPORTADORA DEL SUR S.R.L.', fechaObj: new Date(2026, 5, 18), estado: 'Rechazado', monto: '24,500,000', firma: null },
    { id: 3, cdc: '05800155666300100100001031202606183', numero: '001-001-0000103', tipo: 'Nota de Crédito', ruc: '80015782-4', cliente: 'COOPERATIVA MULTIACTIVA NEULAND LIMITADA', fechaObj: new Date(2026, 5, 18), estado: 'Aprobado', monto: '1,200,000', firma: 'SHA-256/SET' },
    { id: 4, cdc: '01800122333300100200034371202606184', numero: '001-002-0003437', tipo: 'Factura', ruc: '3652140-3', cliente: 'FERREIRA FLORENTIN, HUGO CESAR', fechaObj: new Date(2026, 5, 18), estado: 'Aprobado', monto: '930,000', firma: 'SHA-256/SET' },
    { id: 5, cdc: '07800199888300100100022811202606185', numero: '001-001-0002281', tipo: 'Autofactura', ruc: '984512-0', cliente: 'ALVAREZ DUARTE, PEDRO RAMON', fechaObj: new Date(2026, 5, 18), estado: 'Aprobado', monto: '450,000', firma: 'SHA-256/SET' },
    { id: 6, cdc: '01800144333300100100025131202606186', numero: '001-001-0002513', tipo: 'Factura', ruc: '5124789-2', cliente: 'CASTILLO OVIEDO, BLANCA NIEVES', fechaObj: new Date(2026, 5, 18), estado: 'Pendiente', monto: '3,100,000', firma: null },
    { id: 7, cdc: '01800154321300100200034381202606177', numero: '001-002-0003438', tipo: 'Factura', ruc: '80045120-1', cliente: 'DISTRIBUIDORA ORIENTAL S.A.', fechaObj: new Date(2026, 5, 17), estado: 'Aprobado', monto: '18,400,000', firma: 'SHA-256/SET' },
    { id: 8, cdc: '01800166555300100200034391202606178', numero: '001-002-0003439', tipo: 'Factura', ruc: '4102578-6', cliente: 'ORTIZ MEDINA, SERGIO DANIEL', fechaObj: new Date(2026, 5, 17), estado: 'Aprobado', monto: '750,000', firma: 'SHA-256/SET' },
    { id: 9, cdc: '05800155444300100100001041202606179', numero: '001-001-0000104', tipo: 'Nota de Crédito', ruc: '80045120-1', cliente: 'DISTRIBUIDORA ORIENTAL S.A.', fechaObj: new Date(2026, 5, 17), estado: 'Aprobado', monto: '2,500,000', firma: 'SHA-256/SET' },
    { id: 10, cdc: '01800133222300100100025141202606170', numero: '001-001-0002514', tipo: 'Factura', ruc: '1024578-4', cliente: 'DUARTE GIMENEZ, GUSTAVO ADOLFO', fechaObj: new Date(2026, 5, 17), estado: 'Aprobado', monto: '1,120,000', firma: 'SHA-256/SET' },
    { id: 11, cdc: '01800199111300100100025151202606161', numero: '001-001-0002515', tipo: 'Factura', ruc: '80012455-9', cliente: 'IMPORTADORA Y EXPORTADORA DEL SUR S.R.L.', fechaObj: new Date(2026, 5, 16), estado: 'Aprobado', monto: '33,900,000', firma: 'SHA-256/SET' },
    { id: 12, cdc: '06800188222300100100000451202606162', numero: '001-001-0000045', tipo: 'Nota de Débito', ruc: '2345128-1', cliente: 'GIMENEZ ROA, RAMON ALBERTO', fechaObj: new Date(2026, 5, 16), estado: 'Aprobado', monto: '620,000', firma: 'SHA-256/SET' },
    { id: 13, cdc: '01800177333300100300051201202606163', numero: '001-003-0005120', tipo: 'Factura', ruc: '80015782-4', cliente: 'COOPERATIVA MULTIACTIVA NEULAND LIMITADA', fechaObj: new Date(2026, 5, 16), estado: 'Aprobado', monto: '8,450,000', firma: 'SHA-256/SET' },
    { id: 14, cdc: '01800166444300100300051211202606154', numero: '001-003-0005121', tipo: 'Factura', ruc: '4512988-0', cliente: 'BENITEZ GOMEZ, MARIA ELENA', fechaObj: new Date(2026, 5, 15), estado: 'Rechazado', monto: '1,400,000', firma: null },
    { id: 15, cdc: '08800155555300100100001891202606155', numero: '001-001-0000189', tipo: 'Nota de Remisión', ruc: '80045120-1', cliente: 'DISTRIBUIDORA ORIENTAL S.A.', fechaObj: new Date(2026, 5, 15), estado: 'Aprobado', monto: '0', firma: 'SHA-256/SET' },
    { id: 16, cdc: '01800144666300100100025161202606146', numero: '001-001-0002516', tipo: 'Factura', ruc: '1245789-5', cliente: 'VALDEZ SANABRIA, JORGE LUIS', fechaObj: new Date(2026, 5, 14), estado: 'Aprobado', monto: '5,230,000', firma: 'SHA-256/SET' },
    { id: 17, cdc: '01800133777300100100025171202606147', numero: '001-001-0002517', tipo: 'Factura', ruc: '80012455-9', cliente: 'IMPORTADORA Y EXPORTADORA DEL SUR S.R.L.', fechaObj: new Date(2026, 5, 14), estado: 'Aprobado', monto: '11,800,000', firma: 'SHA-256/SET' },
    { id: 18, cdc: '07800122888300100100022821202606138', numero: '001-001-0002282', tipo: 'Autofactura', ruc: '3214569-8', cliente: 'MENDOZA INSFRAN, CARLOS RAUL', fechaObj: new Date(2026, 5, 13), estado: 'Aprobado', monto: '350,000', firma: 'SHA-256/SET' },
    { id: 19, cdc: '01800111999300100200034401202606139', numero: '001-002-0003440', tipo: 'Factura', ruc: '3652140-3', cliente: 'FERREIRA FLORENTIN, HUGO CESAR', fechaObj: new Date(2026, 5, 13), estado: 'Pendiente', monto: '2,150,000', firma: null },
    { id: 20, cdc: '01800100111300100100025181202606120', numero: '001-001-0002518', tipo: 'Factura', ruc: '80015782-4', cliente: 'COOPERATIVA MULTIACTIVA NEULAND LIMITADA', fechaObj: new Date(2026, 5, 12), estado: 'Aprobado', monto: '42,000,000', firma: 'SHA-256/SET' },
    { id: 21, cdc: '01800111222300100100025191202606121', numero: '001-001-0002519', tipo: 'Factura', ruc: '5124789-2', cliente: 'CASTILLO OVIEDO, BLANCA NIEVES', fechaObj: new Date(2026, 5, 12), estado: 'Aprobado', monto: '7,800,000', firma: 'SHA-256/SET' },
    { id: 22, cdc: '05800122333300100100001051202606112', numero: '001-001-0000105', tipo: 'Nota de Crédito', ruc: '80012455-9', cliente: 'IMPORTADORA Y EXPORTADORA DEL SUR S.R.L.', fechaObj: new Date(2026, 5, 11), estado: 'Aprobado', monto: '4,100,000', firma: 'SHA-256/SET' },
    { id: 23, cdc: '01800133444300100300051221202606113', numero: '001-003-0005122', tipo: 'Factura', ruc: '80045120-1', cliente: 'DISTRIBUIDORA ORIENTAL S.A.', fechaObj: new Date(2026, 5, 11), estado: 'Aprobado', monto: '15,600,000', firma: 'SHA-256/SET' },
    { id: 24, cdc: '01800144555300100100025201202606104', numero: '001-001-0002520', tipo: 'Factura', ruc: '984512-0', cliente: 'ALVAREZ DUARTE, PEDRO RAMON', fechaObj: new Date(2026, 5, 10), estado: 'Aprobado', monto: '1,950,000', firma: 'SHA-256/SET' },
    { id: 25, cdc: '01800155666300100200034411202606105', numero: '001-002-0003441', tipo: 'Factura', ruc: '4102578-6', cliente: 'ORTIZ MEDINA, SERGIO DANIEL', fechaObj: new Date(2026, 5, 10), estado: 'Rechazado', monto: '8,400,000', firma: null },
    { id: 26, cdc: '01800166777300100100025211202606096', numero: '001-001-0002521', tipo: 'Factura', ruc: '80015782-4', cliente: 'COOPERATIVA MULTIACTIVA NEULAND LIMITADA', fechaObj: new Date(2026, 5, 9), estado: 'Aprobado', monto: '6,300,000', firma: 'SHA-256/SET' },
    { id: 27, cdc: '08800177888300100100001901202606097', numero: '001-001-0000190', tipo: 'Nota de Remisión', ruc: '80012455-9', cliente: 'IMPORTADORA Y EXPORTADORA DEL SUR S.R.L.', fechaObj: new Date(2026, 5, 9), estado: 'Aprobado', monto: '0', firma: 'SHA-256/SET' },
    { id: 28, cdc: '01800188999300100100025221202606088', numero: '001-001-0002522', tipo: 'Factura', ruc: '1024578-4', cliente: 'DUARTE GIMENEZ, GUSTAVO ADOLFO', fechaObj: new Date(2026, 5, 8), estado: 'Aprobado', monto: '2,750,000', firma: 'SHA-256/SET' },
    { id: 29, cdc: '01800199010300100300051231202606089', numero: '001-003-0005123', tipo: 'Factura', ruc: '80045120-1', cliente: 'DISTRIBUIDORA ORIENTAL S.A.', fechaObj: new Date(2026, 5, 8), estado: 'Pendiente', monto: '19,100,000', firma: null },
    { id: 30, cdc: '06800100222300100100000461202606070', numero: '001-001-0000046', tipo: 'Nota de Débito', ruc: '3652140-3', cliente: 'FERREIRA FLORENTIN, HUGO CESAR', fechaObj: new Date(2026, 5, 7), estado: 'Aprobado', monto: '480,000', firma: 'SHA-256/SET' },
    { id: 31, cdc: '01800111333300100100025231202606071', numero: '001-001-0002523', tipo: 'Factura', ruc: '1245789-5', cliente: 'VALDEZ SANABRIA, JORGE LUIS', fechaObj: new Date(2026, 5, 7), estado: 'Aprobado', monto: '3,850,000', firma: 'SHA-256/SET' },
    { id: 32, cdc: '07800122444300100100022831202606062', numero: '001-001-0002283', tipo: 'Autofactura', ruc: '4512988-0', cliente: 'BENITEZ GOMEZ, MARIA ELENA', fechaObj: new Date(2026, 5, 6), estado: 'Aprobado', monto: '900,000', firma: 'SHA-256/SET' },
    { id: 33, cdc: '01800133555300100200034421202606063', numero: '001-002-0003442', tipo: 'Factura', ruc: '80015782-4', cliente: 'COOPERATIVA MULTIACTIVA NEULAND LIMITADA', fechaObj: new Date(2026, 5, 6), estado: 'Aprobado', monto: '12,400,000', firma: 'SHA-256/SET' },
    { id: 34, cdc: '01800144666300100100025241202606054', numero: '001-001-0002524', tipo: 'Factura', ruc: '3214569-8', cliente: 'MENDOZA INSFRAN, CARLOS RAUL', fechaObj: new Date(2026, 5, 5), estado: 'Rechazado', monto: '5,600,000', firma: null },
    { id: 35, cdc: '05800155777300100100001061202606055', numero: '001-001-0000106', tipo: 'Nota de Crédito', ruc: '80045120-1', cliente: 'DISTRIBUIDORA ORIENTAL S.A.', fechaObj: new Date(2026, 5, 5), estado: 'Aprobado', monto: '1,750,000', firma: 'SHA-256/SET' },
    { id: 36, cdc: '01800166888300100300051241202606046', numero: '001-003-0005124', tipo: 'Factura', ruc: '80012455-9', cliente: 'IMPORTADORA Y EXPORTADORA DEL SUR S.R.L.', fechaObj: new Date(2026, 5, 4), estado: 'Aprobado', monto: '27,300,000', firma: 'SHA-256/SET' },
    { id: 37, cdc: '01800177999300100100025251202606047', numero: '001-001-0002525', tipo: 'Factura', ruc: '5124789-2', cliente: 'CASTILLO OVIEDO, BLANCA NIEVES', fechaObj: new Date(2026, 5, 4), estado: 'Aprobado', monto: '4,200,000', firma: 'SHA-256/SET' },
    { id: 38, cdc: '08800188000300100100001911202606038', numero: '001-001-0000191', tipo: 'Nota de Remisión', ruc: '3652140-3', cliente: 'FERREIRA FLORENTIN, HUGO CESAR', fechaObj: new Date(2026, 5, 3), estado: 'Aprobado', monto: '0', firma: 'SHA-256/SET' },
    { id: 39, cdc: '01800199111300100200034431202606039', numero: '001-002-0003443', tipo: 'Factura', ruc: '984512-0', cliente: 'ALVAREZ DUARTE, PEDRO RAMON', fechaObj: new Date(2026, 5, 3), estado: 'Pendiente', monto: '1,800,000', firma: null },
    { id: 40, cdc: '01800100222300100100025261202606020', numero: '001-001-0002526', tipo: 'Factura', ruc: '80015782-4', cliente: 'COOPERATIVA MULTIACTIVA NEULAND LIMITADA', fechaObj: new Date(2026, 5, 2), estado: 'Aprobado', monto: '9,450,000', firma: 'SHA-256/SET' },
    { id: 41, cdc: '01800111333300100100025271202606021', numero: '001-001-0002527', tipo: 'Factura', ruc: '4102578-6', cliente: 'ORTIZ MEDINA, SERGIO DANIEL', fechaObj: new Date(2026, 5, 2), estado: 'Aprobado', monto: '3,200,000', firma: 'SHA-256/SET' },
    { id: 42, cdc: '06800122444300100100000471202606022', numero: '001-001-0000047', tipo: 'Nota de Débito', ruc: '80045120-1', cliente: 'DISTRIBUIDORA ORIENTAL S.A.', fechaObj: new Date(2026, 5, 2), estado: 'Aprobado', monto: '1,150,000', firma: 'SHA-256/SET' },
    { id: 43, cdc: '01800133555300100300051251202606013', numero: '001-003-0005125', tipo: 'Factura', ruc: '80012455-9', cliente: 'IMPORTADORA Y EXPORTADORA DEL SUR S.R.L.', fechaObj: new Date(2026, 5, 1), estado: 'Aprobado', monto: '16,200,000', firma: 'SHA-256/SET' },
    { id: 44, cdc: '01800144666300100100025281202606014', numero: '001-001-0002528', tipo: 'Factura', ruc: '1024578-4', cliente: 'DUARTE GIMENEZ, GUSTAVO ADOLFO', fechaObj: new Date(2026, 5, 1), estado: 'Aprobado', monto: '890,000', firma: 'SHA-256/SET' },
    { id: 45, cdc: '05800155777300100100001071202606015', numero: '001-001-0000107', tipo: 'Nota de Crédito', ruc: '1245789-5', cliente: 'VALDEZ SANABRIA, JORGE LUIS', fechaObj: new Date(2026, 5, 1), estado: 'Aprobado', monto: '450,000', firma: 'SHA-256/SET' },
    { id: 46, cdc: '01800166888300100200034441202606016', numero: '001-002-0003444', tipo: 'Factura', ruc: '80015782-4', cliente: 'COOPERATIVA MULTIACTIVA NEULAND LIMITADA', fechaObj: new Date(2026, 5, 1), estado: 'Pendiente', monto: '11,250,000', firma: null },
    { id: 47, cdc: '07800177999300100100022841202606017', numero: '001-001-0002284', tipo: 'Autofactura', ruc: '2345128-1', cliente: 'GIMENEZ ROA, RAMON ALBERTO', fechaObj: new Date(2026, 5, 1), estado: 'Aprobado', monto: '700,000', firma: 'SHA-256/SET' },
    { id: 48, cdc: '01800188000300100100025291202606018', numero: '001-001-0002529', tipo: 'Factura', ruc: '4512988-0', cliente: 'BENITEZ GOMEZ, MARIA ELENA', fechaObj: new Date(2026, 5, 1), estado: 'Aprobado', monto: '2,900,000', firma: 'SHA-256/SET' },
    { id: 49, cdc: '01800199111300100300051261202606019', numero: '001-003-0005126', tipo: 'Factura', ruc: '80045120-1', cliente: 'DISTRIBUIDORA ORIENTAL S.A.', fechaObj: new Date(2026, 5, 1), estado: 'Aprobado', monto: '22,400,000', firma: 'SHA-256/SET' },
    { id: 50, cdc: '08800100222300100100001921202606010', numero: '001-001-0000192', tipo: 'Nota de Remisión', ruc: '3214569-8', cliente: 'MENDOZA INSFRAN, CARLOS RAUL', fechaObj: new Date(2026, 5, 1), estado: 'Rechazado', monto: '0', firma: null }
  ];

  return (
    <Box sx={{ display: 'flex', bgcolor: themeBg, minHeight: '100vh', transition: 'background-color 0.3s' }}>
      
      {/* ==================== MENÚ LATERAL PERSISTENTE Y COLAPSABLE ==================== */}
      <Drawer
        variant="persistent"
        open={sidebarAbierto}
        sx={{
          width: widthMenuDinamico,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: widthMenuDinamico,
            boxSizing: 'border-box',
            borderRight: `1px solid ${themeBorder}`,
            bgcolor: themeCardBg,
            transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            overflowX: 'hidden'
          },
        }}
      >
        <Box sx={{ height: '64px', px: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${themeBorder}` }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Avatar sx={{ bgcolor: '#3b82f6', width: 28, height: 28, fontSize: '11px', fontWeight: 800 }}>N</Avatar>
            <Box>
              <Typography sx={{ fontSize: '12px', fontWeight: 800, color: themeText, lineHeight: 1.1, letterSpacing: '0.5px' }}>Miguel E.</Typography>
              <Typography sx={{ fontSize: '9px', fontWeight: 700, color: '#3b82f6', letterSpacing: '0.3px' }}>ENTERPRISE SUITE</Typography>
            </Box>
          </Box>
          <IconButton onClick={() => setSidebarAbierto(false)} sx={{ color: themeTextMuted }}>
            <Menu sx={{ fontSize: '18px' }} />
          </IconButton>
        </Box>

        <List sx={{ px: 2, py: 2, display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {[
            { texto: 'Doc. Electrónicos', icono: <ReceiptLong />, activo: true },
            { texto: 'Facturación', icono: <Article />, flecha: true },
            { texto: 'Acciones Masivas', icono: <GridView />, flecha: true },
            { texto: 'Usuarios y Permisos', icono: <Group />, flecha: true },
            { texto: 'Configuraciones', icono: <Settings />, flecha: true },
            { texto: 'Registro Productos', icono: <Inventory />, flecha: true },
            { texto: 'Registro Contactos', icono: <Contacts />, flecha: true },
            { texto: 'Cambiar Contraseña', icono: <Lock />, flecha: true },
          ].map((item, index) => (
            <ListItem key={index} disablePadding>
              <ListItemButton sx={{
                borderRadius: '8px', py: '8px', px: 1.5,
                bgcolor: item.activo ? 'rgba(59, 130, 246, 0.08)' : 'transparent',
                color: item.activo ? '#3b82f6' : themeTextMuted,
                borderLeft: item.activo ? '3px solid #3b82f6' : '3px solid transparent',
                '&:hover': { bgcolor: 'rgba(59, 130, 246, 0.04)', color: themeText }
              }}>
                <ListItemIcon sx={{ minWidth: '32px', color: item.activo ? '#3b82f6' : themeTextMuted, '& svg': { fontSize: '18px' } }}>
                  {item.icono}
                </ListItemIcon>
                <ListItemText 
                  primary={item.texto} 
                  slotProps={{
                    primary: {
                      sx: { fontSize: '12.5px', fontWeight: item.activo ? 700 : 600 }
                    }
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>{/* ==================== ÁREA DE TRABAJO DERECHA (DINÁMICA) ==================== */}
      <Box sx={{ 
        flexGrow: 1, 
        display: 'flex', 
        flexDirection: 'column', 
        minHeight: '100vh', 
        width: `calc(100vw - ${widthMenuDinamico}px)`,
        transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        overflow: 'hidden'
      }}>
        
        {/* ==================== HEADER SUPERIOR GLOBAL ==================== */}
        <Box component="header" sx={{ 
          height: '64px', px: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          bgcolor: themeCardBg, borderBottom: `1px solid ${themeBorder}`, transition: 'background-color 0.3s'
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {!sidebarAbierto && (
              <IconButton onClick={() => setSidebarAbierto(true)} sx={{ color: themeTextMuted, border: `1px solid ${themeBorder}`, borderRadius: '6px', p: '5px' }}>
                <Menu sx={{ fontSize: '18px' }} />
              </IconButton>
            )}
            <Typography sx={{ fontSize: '15px', fontWeight: 700, color: themeText }}>
              Consola de Comprobantes Electrónicos SIFEN
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <IconButton onClick={() => setDarkMode(!darkMode)} sx={{ color: themeTextMuted, width: 36, height: 36 }}>
              {darkMode ? <WbSunnyOutlined sx={{ fontSize: '20px' }} /> : <DarkModeOutlined sx={{ fontSize: '20px' }} />}
            </IconButton>
            <IconButton sx={{ color: themeTextMuted, width: 36, height: 36 }}>
              <NotificationsNone sx={{ fontSize: '20px' }} />
            </IconButton>
            <Box sx={{ width: '1px', height: '20px', bgcolor: themeBorder, mx: 0.5 }} />
            <Avatar sx={{ bgcolor: '#f59e0b', width: 32, height: 32, fontSize: '12px', fontWeight: 700, color: '#fff' }}>
              M
            </Avatar>
          </Box>
        </Box>

        {/* ==================== CONTENEDOR PRINCIPAL DE AUDITORÍA ==================== */}
        <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 2, flexGrow: 1, overflowY: 'auto' }}>
          
          {/* ==================== PANEL AVANZADO DE FILTROS ==================== */}
          <Paper sx={{ p: 2, borderRadius: '12px', border: `1px solid ${themeBorder}`, bgcolor: themeCardBg, boxShadow: 'none', display: 'flex', flexDirection: 'column', gap: 1.5, transition: 'background-color 0.3s' }}>
            
            {/* PRIMERA FILA: CONTROL DE FECHAS (CALENDARIOS FLOTANTES) Y TIPOS DE DE */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
              
              {/* SELECTOR FECHA EMISIÓN DESDE */}
              <Box sx={{ position: 'relative' }}>
                <Typography sx={{ fontSize: '10.5px', fontWeight: 700, color: themeTextMuted, mb: '4px', textTransform: 'uppercase', letterSpacing: '0.3px' }}>Fecha Emisión Desde:</Typography>
                <Button 
                  onClick={() => setAbrirCalDesde(!abrirCalDesde)}
                  variant="outlined" 
                  startIcon={<CalendarMonthOutlined sx={{ fontSize: '16px', color: '#3b82f6' }} />}
                  sx={{ height: '36px', px: 1.5, borderRadius: '8px', borderColor: themeBorder, color: themeText, textTransform: 'none', fontSize: '12px', fontWeight: 600, bgcolor: themeInputBg, '&:hover': { borderColor: '#475569', bgcolor: themeInputBg } }}
                >
                  {fechaDesde.toLocaleDateString('es-PY')}
                </Button>
                {abrirCalDesde && (
                  <ClickAwayListener onClickAway={() => setAbrirCalDesde(false)}>
                    <Paper sx={{ position: 'absolute', top: '58px', zIndex: 100, p: 1.5, width: '250px', border: `1px solid ${themeBorder}`, bgcolor: themeCardBg, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}>
                      <Typography sx={{ fontSize: '11px', fontWeight: 700, color: themeTextMuted, mb: 1 }}>Junio 2026 (Auditoría)</Typography>
                      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 0.5 }}>
                        {[1, 5, 10, 15, 20, 25, 30].map((dia) => (
                          <Button key={dia} size="small" onClick={() => { setFechaDesde(new Date(2026, 5, dia)); setAbrirCalDesde(false); setPaginaActual(1); }} sx={{ minWidth: 0, py: '4px', fontSize: '11px', color: themeText, fontWeight: fechaDesde.getDate() === dia ? 700 : 500, bgcolor: fechaDesde.getDate() === dia ? 'rgba(59,130,246,0.15)' : 'transparent' }}>
                            {dia < 10 ? `0${dia}` : dia}
                          </Button>
                        ))}
                      </Box>
                    </Paper>
                  </ClickAwayListener>
                )}
              </Box>

              {/* SELECTOR FECHA EMISIÓN HASTA */}
              <Box sx={{ position: 'relative' }}>
                <Typography sx={{ fontSize: '10.5px', fontWeight: 700, color: themeTextMuted, mb: '4px', textTransform: 'uppercase', letterSpacing: '0.3px' }}>Fecha Emisión Hasta:</Typography>
                <Button 
                  onClick={() => setAbrirCalHasta(!abrirCalHasta)}
                  variant="outlined" 
                  startIcon={<CalendarMonthOutlined sx={{ fontSize: '16px', color: '#e11d48' }} />}
                  sx={{ height: '36px', px: 1.5, borderRadius: '8px', borderColor: themeBorder, color: themeText, textTransform: 'none', fontSize: '12px', fontWeight: 600, bgcolor: themeInputBg, '&:hover': { borderColor: '#475569', bgcolor: themeInputBg } }}
                >
                  {fechaHasta.toLocaleDateString('es-PY')}
                </Button>
                {abrirCalHasta && (
                  <ClickAwayListener onClickAway={() => setAbrirCalHasta(false)}>
                    <Paper sx={{ position: 'absolute', top: '58px', zIndex: 100, p: 1.5, width: '250px', border: `1px solid ${themeBorder}`, bgcolor: themeCardBg, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}>
                      <Typography sx={{ fontSize: '11px', fontWeight: 700, color: themeTextMuted, mb: 1 }}>Junio 2026 (Auditoría)</Typography>
                      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 0.5 }}>
                        {[1, 5, 10, 15, 20, 25, 30].map((dia) => (
                          <Button key={dia} size="small" onClick={() => { setFechaHasta(new Date(2026, 5, dia)); setAbrirCalHasta(false); setPaginaActual(1); }} sx={{ minWidth: 0, py: '4px', fontSize: '11px', color: themeText, fontWeight: fechaHasta.getDate() === dia ? 700 : 500, bgcolor: fechaHasta.getDate() === dia ? 'rgba(225,29,72,0.12)' : 'transparent' }}>
                            {dia < 10 ? `0${dia}` : dia}
                          </Button>
                        ))}
                      </Box>
                    </Paper>
                  </ClickAwayListener>
                )}
              </Box>

              {/* CHECKBOXES DE TIPOS DE DOCUMENTO ELECTRÓNICO */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, pt: 2 }}>
                {Object.keys(filtrosTipo).map((tipo) => (
                  <FormControlLabel
                    key={tipo}
                    control={
                      <Checkbox 
                        size="small"
                        checked={filtrosTipo[tipo]}
                        onChange={(e) => { setFiltrosTipo({ ...filtrosTipo, [tipo]: e.target.checked }); setPaginaActual(1); }}
                        sx={{ color: themeBorder, '&.Mui-checked': { color: '#3b82f6' }, '& .MuiSvgIcon-root': { fontSize: 16 } }}
                      />
                    }
                    label={<Typography sx={{ fontSize: '12px', fontWeight: 600, color: themeText }}>{tipo}</Typography>}
                  />
                ))}
              </Box>
            </Box>{/* SEGUNDA FILA: FILTROS DE ESTADO SIFEN (CON CONTADORES REALES) */}
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pt: 1.5, borderTop: `1px dashed ${themeBorder}` }}>
              <Box sx={{ display: 'flex', gap: 3 }}>
                {[
                  { clave: 'Aprobados', etiqueta: 'Aprobados por SET', total: comprobantes.filter(c => c.estado === 'Aprobado').length },
                  { clave: 'Pendientes', etiqueta: 'Pendientes SIFEN', total: comprobantes.filter(c => c.estado === 'Pendiente').length },
                  { clave: 'Rechazados', etiqueta: 'Rechazados / Errores', total: comprobantes.filter(c => c.estado === 'Rechazado').length }
                ].map((est) => (
                  <FormControlLabel
                    key={est.clave}
                    control={
                      <Checkbox 
                        size="small"
                        checked={filtrosEstado[est.clave]}
                        onChange={(e) => { setFiltrosEstado({ ...filtrosEstado, [est.clave]: e.target.checked }); setPaginaActual(1); }}
                        sx={{ color: themeBorder, '&.Mui-checked': { color: '#3b82f6' }, '& .MuiSvgIcon-root': { fontSize: 16 } }}
                      />
                    }
                    label={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography sx={{ fontSize: '12px', fontWeight: 600, color: themeText }}>{est.etiqueta}</Typography>
                        <Box sx={{ px: 1, py: '1px', borderRadius: '10px', bgcolor: themeInputBg, fontSize: '10px', fontWeight: 700, color: themeTextMuted }}>
                          {est.total}
                        </Box>
                      </Box>
                    }
                  />
                ))}
              </Box>

              <Button 
                size="small" 
                variant="text"
                onClick={() => {
                  setBusqueda('');
                  setFechaDesde(new Date(2026, 5, 1));
                  setFechaHasta(new Date(2026, 5, 30));
                  setFiltrosTipo({ Factura: true, Autofactura: true, 'Nota de Crédito': true, 'Nota de Débito': true, 'Nota de Remisión': true });
                  setFiltrosEstado({ Aprobados: true, Rechazados: true, Pendientes: true });
                  setPaginaActual(1);
                }}
                sx={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'none', '&:hover': { color: '#3b82f6' } }}
              >
                Restablecer Filtros de Consola
              </Button>
            </Box>
          </Paper>

          {/* ==================== BARRA DE BÚSQUEDA INTELIGENTE CORREGIDA ==================== */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 0.5 }}>
            <TextField
              size="small"
              value={busqueda}
              onChange={(e) => { setBusqueda(e.target.value); setPaginaActual(1); }}
              placeholder="Buscar por CDC, RUC, Razón Social o Número de Comprobante electrónico..."
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search sx={{ color: '#64748b', fontSize: '18px' }} />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{ 
                width: '450px',
                '& .MuiOutlinedInput-root': {
                  height: '36px', bgcolor: themeCardBg, borderRadius: '8px', fontSize: '12.5px', color: themeText,
                  '& fieldset': { borderColor: themeBorder },
                  '&:hover fieldset': { borderColor: '#475569' },
                  '&.Mui-focused fieldset': { borderColor: '#3b82f6', borderWidth: '1px' }
                }
              }}
            />

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Button size="small" variant="outlined" startIcon={<FileDownload sx={{ fontSize: '14px' }} />} sx={{ height: '36px', borderRadius: '8px', borderColor: themeBorder, color: themeTextMuted, textTransform: 'none', fontSize: '12px', fontWeight: 600, '&:hover': { borderColor: '#475569', bgcolor: 'transparent' } }}>
                Exportar CSV
              </Button>
              <Button size="small" variant="contained" startIcon={<LocalPrintshop sx={{ fontSize: '14px' }} />} sx={{ height: '36px', borderRadius: '8px', bgcolor: '#3b82f6', color: '#fff', textTransform: 'none', fontSize: '12px', fontWeight: 600, boxShadow: 'none', '&:hover': { bgcolor: '#1d4ed8', boxShadow: 'none' } }}>
                Imprimir Lote
              </Button>
            </Box>
          </Box>

          {/* ==================== MOTOR DE FILTRADO Y DETECCIÓN (useMemo) ==================== */}
          {(() => {
            const datosFiltrados = useMemo(() => {
              return comprobantes.filter(item => {
                const cumpleTexto = 
                  item.cliente.toLowerCase().includes(busqueda.toLowerCase()) ||
                  item.ruc.includes(busqueda) ||
                  item.numero.includes(busqueda) ||
                  item.cdc.includes(busqueda);

                const cumpleTipo = filtrosTipo[item.tipo] === true;
                const cumpleFecha = item.fechaObj >= fechaDesde && item.fechaObj <= fechaHasta;

                let cumpleEstado = false;
                if (item.estado === 'Aprobado' && filtrosEstado.Aprobados) cumpleEstado = true;
                if (item.estado === 'Pendiente' && filtrosEstado.Pendientes) cumpleEstado = true;
                if (item.estado === 'Rechazado' && filtrosEstado.Rechazados) cumpleEstado = true;

                return cumpleTexto && cumpleTipo && cumpleFecha && cumpleEstado;
              });
            }, [busqueda, filtrosTipo, filtrosEstado, fechaDesde, fechaHasta]);

            const totalRegistros = datosFiltrados.length;
            const totalPaginas = Math.ceil(totalRegistros / registrosPorPagina) || 1;
            const indiceInicial = (paginaActual - 1) * registrosPorPagina;
            const registrosPaginados = datosFiltrados.slice(indiceInicial, indiceInicial + registrosPorPagina);

            return (
              <>
                {/* ==================== CONTENEDOR DE TABLA CON SCROLLBAR PREMIUM ==================== */}
                <TableContainer component={Paper} sx={{ 
                  borderRadius: '12px', border: `1px solid ${themeBorder}`, bgcolor: themeCardBg, 
                  boxShadow: 'none', overflowY: 'auto', maxHeight: '510px', transition: 'all 0.3s ease',
                  
                  /* ELIMINACIÓN DE LA BARRA NEGRA - ESTILIZACIÓN PREMIUM DE SCROLLBAR */
                  '&::-webkit-scrollbar': {
                    width: '8px',
                    height: '8px',
                  },
                  '&::-webkit-scrollbar-track': {
                    background: 'transparent',
                  },
                  '&::-webkit-scrollbar-thumb': {
                    backgroundColor: darkMode ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.08)',
                    borderRadius: '20px',
                    border: '2px solid transparent',
                  },
                  '&::-webkit-scrollbar-thumb:hover': {
                    backgroundColor: darkMode ? 'rgba(255, 255, 255, 0.25)' : 'rgba(15, 23, 42, 0.18)',
                  },
                }}>
                  <Table stickyHeader size="small" sx={{ '& .MuiTableCell-root': { py: '8px', px: 2, borderColor: themeBorder, fontSize: '12px' } }}>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ bgcolor: darkMode ? '#1e293b' : '#f1f5f9', color: themeTextMuted, fontWeight: 700, width: '40px' }}></TableCell>
                        <TableCell sx={{ bgcolor: darkMode ? '#1e293b' : '#f1f5f9', color: themeTextMuted, fontWeight: 700, width: '130px' }}>CDC Control SIFEN</TableCell>
                        <TableCell sx={{ bgcolor: darkMode ? '#1e293b' : '#f1f5f9', color: themeTextMuted, fontWeight: 700, width: '110px' }}>Número DE</TableCell>
                        <TableCell sx={{ bgcolor: darkMode ? '#1e293b' : '#f1f5f9', color: themeTextMuted, fontWeight: 700, width: '90px' }}>Tipo</TableCell>
                        <TableCell sx={{ bgcolor: darkMode ? '#1e293b' : '#f1f5f9', color: themeTextMuted, fontWeight: 700, width: '100px' }}>RUC</TableCell>
                        <TableCell sx={{ bgcolor: darkMode ? '#1e293b' : '#f1f5f9', color: themeTextMuted, fontWeight: 700 }}>Razón Social Receptor</TableCell>
                        <TableCell sx={{ bgcolor: darkMode ? '#1e293b' : '#f1f5f9', color: themeTextMuted, fontWeight: 700, width: '120px' }}>Firma Digital</TableCell>
                        <TableCell sx={{ bgcolor: darkMode ? '#1e293b' : '#f1f5f9', color: themeTextMuted, fontWeight: 700, width: '90px', textAlign: 'center' }}>Estado</TableCell>
                        <TableCell sx={{ bgcolor: darkMode ? '#1e293b' : '#f1f5f9', color: themeTextMuted, fontWeight: 700, width: '100px', textAlign: 'right' }}>Monto (PYG)</TableCell>
                        <TableCell sx={{ bgcolor: darkMode ? '#1e293b' : '#f1f5f9', color: themeTextMuted, fontWeight: 700, width: '110px', textAlign: 'center' }}>Acciones</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {registrosPaginados.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={10} sx={{ textAlign: 'center', py: 8, color: '#64748b' }}>
                            <ReportProblem sx={{ fontSize: '32px', mb: 1, color: '#f59e0b' }} />
                            <Typography sx={{ fontSize: '13px', fontWeight: 600 }}>Ningún comprobante electrónico coincide con los filtros aplicados</Typography>
                          </TableCell>
                        </TableRow>
                      ) : (
                        registrosPaginados.map((row) => {
                          const esAprobado = row.estado === 'Aprobado';
                          const esPendiente = row.estado === 'Pendiente';
                          const colorBadgeBg = esAprobado ? 'rgba(34, 197, 94, 0.1)' : esPendiente ? 'rgba(245, 158, 11, 0.1)' : 'rgba(239, 68, 68, 0.1)';
                          const colorBadgeText = esAprobado ? '#22c55e' : esPendiente ? '#f59e0b' : '#ef4444';

                          return (
                            <TableRow key={row.id} sx={{ '&:hover': { bgcolor: darkMode ? 'rgba(255,255,255,0.01)' : 'rgba(0,0,0,0.01)' } }}>
                              <TableCell><Checkbox size="small" sx={{ color: themeBorder, p: 0, '&.Mui-checked': { color: '#3b82f6' } }} /></TableCell>
                              <TableCell sx={{ fontFamily: 'monospace', fontSize: '11px', color: '#3b82f6', letterSpacing: '-0.3px' }}>
                                <Tooltip title={row.cdc} arrow placement="top">
                                  <span>{row.cdc.substring(0, 6)}...{row.cdc.substring(row.cdc.length - 6)}</span>
                                </Tooltip>
                              </TableCell>
                              <TableCell sx={{ fontWeight: 600, color: themeText }}>{row.numero}</TableCell>
                              <TableCell sx={{ color: themeTextMuted, fontWeight: 500 }}>{row.tipo}</TableCell>
                              <TableCell sx={{ fontFamily: 'monospace', color: themeText }}>{row.ruc}</TableCell>
                              <TableCell sx={{ fontWeight: 600, color: themeText, textTransform: 'uppercase', fontSize: '11.5px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '220px' }}>
                                {row.cliente}
                              </TableCell>
                              <TableCell sx={{ fontSize: '11px', color: '#64748b' }}>{row.firma || <span style={{ opacity: 0.4 }}>No firmado</span>}</TableCell>
                              <TableCell sx={{ textAlign: 'center' }}>
                                <Box sx={{ display: 'inline-block', px: 1.5, py: '2px', borderRadius: '6px', bgcolor: colorBadgeBg, color: colorBadgeText, fontSize: '10.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.3px' }}>
                                  {row.estado}
                                </Box>
                              </TableCell>
                              <TableCell sx={{ textAlign: 'right', fontWeight: 700, color: themeText, fontFamily: 'monospace' }}>{row.monto}</TableCell><TableCell sx={{ textAlign: 'center' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
                                  <Tooltip title="Descargar XML SIFEN" arrow>
                                    <IconButton size="small" sx={{ p: '4px', color: '#64748b', '&:hover': { color: '#3b82f6', bgcolor: 'transparent' } }}>
                                      <Code sx={{ fontSize: '15px' }} />
                                    </IconButton>
                                  </Tooltip>
                                  <Tooltip title="Ver KUDE (PDF)" arrow>
                                    <IconButton size="small" sx={{ p: '4px', color: '#64748b', '&:hover': { color: '#ef4444', bgcolor: 'transparent' } }}>
                                      <PictureAsPdf sx={{ fontSize: '15px' }} />
                                    </IconButton>
                                  </Tooltip>
                                  <Tooltip title="Enviar por Email" arrow>
                                    <IconButton size="small" sx={{ p: '4px', color: '#64748b', '&:hover': { color: '#10b981', bgcolor: 'transparent' } }}>
                                      <Email sx={{ fontSize: '15px' }} />
                                    </IconButton>
                                  </Tooltip>
                                </Box>
                              </TableCell>
                            </TableRow>
                          );
                        })
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>

                {/* ==================== CONTROL CARRUSEL / SLIDER DE PAGINACIÓN PREMIUM ==================== */}
                <Box sx={{ 
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                  mt: 2, p: 2, borderRadius: '10px', border: `1px solid ${themeBorder}`, 
                  bgcolor: themeCardBg, transition: 'all 0.3s ease'
                }}>
                  {/* INDICADOR INFORMATIVO DE DENSIDAD DE DATOS */}
                  <Typography sx={{ fontSize: '12.5px', color: themeTextMuted, fontWeight: 500 }}>
                    Mostrando del <span style={{ color: themeText, fontWeight: 700 }}>{totalRegistros === 0 ? 0 : indiceInicial + 1}</span> al <span style={{ color: themeText, fontWeight: 700 }}>{Math.min(indiceInicial + registrosPorPagina, totalRegistros)}</span> de <span style={{ color: '#3b82f6', fontWeight: 700 }}>{totalRegistros}</span> comprobantes electrónicos auditados.
                  </Typography>

                  {/* NAVEGACIÓN EN TIPO CARRUSEL FLUIDO */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    {/* BOTÓN ANTERIOR CARRUSEL */}
                    <IconButton 
                      size="small" 
                      disabled={paginaActual === 1}
                      onClick={() => setPaginaActual(prev => Math.max(prev - 1, 1))}
                      sx={{ 
                        border: `1px solid ${themeBorder}`, borderRadius: '6px', p: '5px', color: themeText,
                        '&:disabled': { opacity: 0.3, color: themeTextMuted },
                        transition: 'all 0.2s', '&:hover': { bgcolor: 'rgba(59, 130, 246, 0.08)', borderColor: '#3b82f6' }
                      }}
                    >
                      <ChevronLeft sx={{ fontSize: '18px' }} />
                    </IconButton>

                    {/* CONTENEDOR INTERACTIVO DE PÁGINAS (CARRUSEL DE NÚMEROS) */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, position: 'relative' }}>
                      {Array.from({ length: totalPaginas }).map((_, index) => {
                        const numPagina = index + 1;
                        const esActiva = paginaActual === numPagina;
                        return (
                          <Box
                            key={numPagina}
                            onClick={() => setPaginaActual(numPagina)}
                            sx={{
                              minWidth: '30px', height: '30px', px: 1, borderRadius: '6px',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontSize: '12px', fontWeight: esActiva ? 700 : 500, cursor: 'pointer',
                              bgcolor: esActiva ? '#3b82f6' : 'transparent',
                              color: esActiva ? '#fff' : themeTextMuted,
                              border: esActiva ? '1px solid #3b82f6' : `1px solid ${themeBorder}`,
                              boxShadow: esActiva ? '0 2px 8px rgba(37, 99, 235, 0.25)' : 'none',
                              transition: 'all 0.2s ease',
                              '&:hover': { 
                                borderColor: '#3b82f6', 
                                color: esActiva ? '#fff' : themeText,
                                bgcolor: esActiva ? '#3b82f6' : 'rgba(59, 130, 246, 0.04)'
                              }
                            }}
                          >
                            {numPagina}
                          </Box>
                        );
                      })}
                    </Box>

                    {/* BOTÓN SIGUIENTE CARRUSEL */}
                    <IconButton 
                      size="small" 
                      disabled={paginaActual === totalPaginas}
                      onClick={() => setPaginaActual(prev => Math.min(prev + 1, totalPaginas))}
                      sx={{ 
                        border: `1px solid ${themeBorder}`, borderRadius: '6px', p: '5px', color: themeText,
                        '&:disabled': { opacity: 0.3, color: themeTextMuted },
                        transition: 'all 0.2s', '&:hover': { bgcolor: 'rgba(59, 130, 246, 0.08)', borderColor: '#3b82f6' }
                      }}
                    >
                      <ChevronRight sx={{ fontSize: '18px' }} />
                    </IconButton>
                  </Box>
                </Box>
              </>
            );
          })()}

        </Box>
      </Box>
    </Box>
  );
}