const { jsx, jsxs, Fragment } = craftercms.libs.reactJsxRuntime;
const React = craftercms.libs.React;
const { memo, forwardRef, useState, createContext, useCallback, useMemo, useContext, useRef, useLayoutEffect, useEffect } = craftercms.libs.React;
const React__default = craftercms.libs.React && Object.prototype.hasOwnProperty.call(craftercms.libs.React, 'default') ? craftercms.libs.React['default'] : craftercms.libs.React;
const Box = craftercms.libs.MaterialUI.Box && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Box, 'default') ? craftercms.libs.MaterialUI.Box['default'] : craftercms.libs.MaterialUI.Box;
const Tabs = craftercms.libs.MaterialUI.Tabs && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Tabs, 'default') ? craftercms.libs.MaterialUI.Tabs['default'] : craftercms.libs.MaterialUI.Tabs;
const Tab = craftercms.libs.MaterialUI.Tab && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Tab, 'default') ? craftercms.libs.MaterialUI.Tab['default'] : craftercms.libs.MaterialUI.Tab;
const Typography = craftercms.libs.MaterialUI.Typography && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Typography, 'default') ? craftercms.libs.MaterialUI.Typography['default'] : craftercms.libs.MaterialUI.Typography;
const Alert = craftercms.libs.MaterialUI.Alert && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Alert, 'default') ? craftercms.libs.MaterialUI.Alert['default'] : craftercms.libs.MaterialUI.Alert;
const Snackbar = craftercms.libs.MaterialUI.Snackbar && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Snackbar, 'default') ? craftercms.libs.MaterialUI.Snackbar['default'] : craftercms.libs.MaterialUI.Snackbar;
const Button = craftercms.libs.MaterialUI.Button && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Button, 'default') ? craftercms.libs.MaterialUI.Button['default'] : craftercms.libs.MaterialUI.Button;
const Chip = craftercms.libs.MaterialUI.Chip && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Chip, 'default') ? craftercms.libs.MaterialUI.Chip['default'] : craftercms.libs.MaterialUI.Chip;
const CircularProgress = craftercms.libs.MaterialUI.CircularProgress && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.CircularProgress, 'default') ? craftercms.libs.MaterialUI.CircularProgress['default'] : craftercms.libs.MaterialUI.CircularProgress;
const Dialog = craftercms.libs.MaterialUI.Dialog && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Dialog, 'default') ? craftercms.libs.MaterialUI.Dialog['default'] : craftercms.libs.MaterialUI.Dialog;
const DialogTitle = craftercms.libs.MaterialUI.DialogTitle && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.DialogTitle, 'default') ? craftercms.libs.MaterialUI.DialogTitle['default'] : craftercms.libs.MaterialUI.DialogTitle;
const DialogContent = craftercms.libs.MaterialUI.DialogContent && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.DialogContent, 'default') ? craftercms.libs.MaterialUI.DialogContent['default'] : craftercms.libs.MaterialUI.DialogContent;
const IconButton = craftercms.libs.MaterialUI.IconButton && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.IconButton, 'default') ? craftercms.libs.MaterialUI.IconButton['default'] : craftercms.libs.MaterialUI.IconButton;
const DownloadRoundedIcon = craftercms.utils.constants.components.get('@mui/icons-material/DownloadRounded') && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get('@mui/icons-material/DownloadRounded'), 'default') ? craftercms.utils.constants.components.get('@mui/icons-material/DownloadRounded')['default'] : craftercms.utils.constants.components.get('@mui/icons-material/DownloadRounded');
const PublishRoundedIcon = craftercms.utils.constants.components.get('@mui/icons-material/PublishRounded') && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get('@mui/icons-material/PublishRounded'), 'default') ? craftercms.utils.constants.components.get('@mui/icons-material/PublishRounded')['default'] : craftercms.utils.constants.components.get('@mui/icons-material/PublishRounded');
const RefreshRoundedIcon = craftercms.utils.constants.components.get('@mui/icons-material/RefreshRounded') && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get('@mui/icons-material/RefreshRounded'), 'default') ? craftercms.utils.constants.components.get('@mui/icons-material/RefreshRounded')['default'] : craftercms.utils.constants.components.get('@mui/icons-material/RefreshRounded');
const CloseRoundedIcon = craftercms.utils.constants.components.get('@mui/icons-material/CloseRounded') && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get('@mui/icons-material/CloseRounded'), 'default') ? craftercms.utils.constants.components.get('@mui/icons-material/CloseRounded')['default'] : craftercms.utils.constants.components.get('@mui/icons-material/CloseRounded');
const { useSelector } = craftercms.libs.ReactRedux;
const { get: get$2, postJSON } = craftercms.utils.ajax;
const { map } = craftercms.libs.rxjs;
const MenuItem = craftercms.libs.MaterialUI.MenuItem && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.MenuItem, 'default') ? craftercms.libs.MaterialUI.MenuItem['default'] : craftercms.libs.MaterialUI.MenuItem;
const Paper = craftercms.libs.MaterialUI.Paper && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Paper, 'default') ? craftercms.libs.MaterialUI.Paper['default'] : craftercms.libs.MaterialUI.Paper;
const TextField = craftercms.libs.MaterialUI.TextField && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.TextField, 'default') ? craftercms.libs.MaterialUI.TextField['default'] : craftercms.libs.MaterialUI.TextField;
const Tooltip = craftercms.libs.MaterialUI.Tooltip && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Tooltip, 'default') ? craftercms.libs.MaterialUI.Tooltip['default'] : craftercms.libs.MaterialUI.Tooltip;
const ArrowUpwardRoundedIcon = craftercms.utils.constants.components.get('@mui/icons-material/ArrowUpwardRounded') && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get('@mui/icons-material/ArrowUpwardRounded'), 'default') ? craftercms.utils.constants.components.get('@mui/icons-material/ArrowUpwardRounded')['default'] : craftercms.utils.constants.components.get('@mui/icons-material/ArrowUpwardRounded');
const ArrowDownwardRoundedIcon = craftercms.utils.constants.components.get('@mui/icons-material/ArrowDownwardRounded') && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get('@mui/icons-material/ArrowDownwardRounded'), 'default') ? craftercms.utils.constants.components.get('@mui/icons-material/ArrowDownwardRounded')['default'] : craftercms.utils.constants.components.get('@mui/icons-material/ArrowDownwardRounded');
const DeleteOutlineRoundedIcon = craftercms.utils.constants.components.get('@mui/icons-material/DeleteOutlineRounded') && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get('@mui/icons-material/DeleteOutlineRounded'), 'default') ? craftercms.utils.constants.components.get('@mui/icons-material/DeleteOutlineRounded')['default'] : craftercms.utils.constants.components.get('@mui/icons-material/DeleteOutlineRounded');
const DialogActions = craftercms.libs.MaterialUI.DialogActions && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.DialogActions, 'default') ? craftercms.libs.MaterialUI.DialogActions['default'] : craftercms.libs.MaterialUI.DialogActions;
const Divider = craftercms.libs.MaterialUI.Divider && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Divider, 'default') ? craftercms.libs.MaterialUI.Divider['default'] : craftercms.libs.MaterialUI.Divider;
const FormControlLabel = craftercms.libs.MaterialUI.FormControlLabel && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.FormControlLabel, 'default') ? craftercms.libs.MaterialUI.FormControlLabel['default'] : craftercms.libs.MaterialUI.FormControlLabel;
const ListSubheader = craftercms.libs.MaterialUI.ListSubheader && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.ListSubheader, 'default') ? craftercms.libs.MaterialUI.ListSubheader['default'] : craftercms.libs.MaterialUI.ListSubheader;
const Switch = craftercms.libs.MaterialUI.Switch && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Switch, 'default') ? craftercms.libs.MaterialUI.Switch['default'] : craftercms.libs.MaterialUI.Switch;
const Table = craftercms.libs.MaterialUI.Table && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Table, 'default') ? craftercms.libs.MaterialUI.Table['default'] : craftercms.libs.MaterialUI.Table;
const TableBody = craftercms.libs.MaterialUI.TableBody && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.TableBody, 'default') ? craftercms.libs.MaterialUI.TableBody['default'] : craftercms.libs.MaterialUI.TableBody;
const TableCell = craftercms.libs.MaterialUI.TableCell && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.TableCell, 'default') ? craftercms.libs.MaterialUI.TableCell['default'] : craftercms.libs.MaterialUI.TableCell;
const TableHead = craftercms.libs.MaterialUI.TableHead && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.TableHead, 'default') ? craftercms.libs.MaterialUI.TableHead['default'] : craftercms.libs.MaterialUI.TableHead;
const TableRow = craftercms.libs.MaterialUI.TableRow && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.TableRow, 'default') ? craftercms.libs.MaterialUI.TableRow['default'] : craftercms.libs.MaterialUI.TableRow;
const Link = craftercms.libs.MaterialUI.Link && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Link, 'default') ? craftercms.libs.MaterialUI.Link['default'] : craftercms.libs.MaterialUI.Link;
const List = craftercms.libs.MaterialUI.List && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.List, 'default') ? craftercms.libs.MaterialUI.List['default'] : craftercms.libs.MaterialUI.List;
const ListItemButton = craftercms.libs.MaterialUI.ListItemButton && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.ListItemButton, 'default') ? craftercms.libs.MaterialUI.ListItemButton['default'] : craftercms.libs.MaterialUI.ListItemButton;
const ListItemText = craftercms.libs.MaterialUI.ListItemText && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.ListItemText, 'default') ? craftercms.libs.MaterialUI.ListItemText['default'] : craftercms.libs.MaterialUI.ListItemText;
const Checkbox = craftercms.libs.MaterialUI.Checkbox && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Checkbox, 'default') ? craftercms.libs.MaterialUI.Checkbox['default'] : craftercms.libs.MaterialUI.Checkbox;
const Step = craftercms.libs.MaterialUI.Step && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Step, 'default') ? craftercms.libs.MaterialUI.Step['default'] : craftercms.libs.MaterialUI.Step;
const StepLabel = craftercms.libs.MaterialUI.StepLabel && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.StepLabel, 'default') ? craftercms.libs.MaterialUI.StepLabel['default'] : craftercms.libs.MaterialUI.StepLabel;
const Stepper = craftercms.libs.MaterialUI.Stepper && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Stepper, 'default') ? craftercms.libs.MaterialUI.Stepper['default'] : craftercms.libs.MaterialUI.Stepper;
const Accordion = craftercms.libs.MaterialUI.Accordion && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Accordion, 'default') ? craftercms.libs.MaterialUI.Accordion['default'] : craftercms.libs.MaterialUI.Accordion;
const AccordionSummary = craftercms.libs.MaterialUI.AccordionSummary && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.AccordionSummary, 'default') ? craftercms.libs.MaterialUI.AccordionSummary['default'] : craftercms.libs.MaterialUI.AccordionSummary;
const AccordionDetails = craftercms.libs.MaterialUI.AccordionDetails && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.AccordionDetails, 'default') ? craftercms.libs.MaterialUI.AccordionDetails['default'] : craftercms.libs.MaterialUI.AccordionDetails;
const ButtonBase = craftercms.libs.MaterialUI.ButtonBase && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.ButtonBase, 'default') ? craftercms.libs.MaterialUI.ButtonBase['default'] : craftercms.libs.MaterialUI.ButtonBase;
const ListItemIcon = craftercms.libs.MaterialUI.ListItemIcon && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.ListItemIcon, 'default') ? craftercms.libs.MaterialUI.ListItemIcon['default'] : craftercms.libs.MaterialUI.ListItemIcon;
const Menu = craftercms.libs.MaterialUI.Menu && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Menu, 'default') ? craftercms.libs.MaterialUI.Menu['default'] : craftercms.libs.MaterialUI.Menu;
const { useTheme } = craftercms.libs.MaterialUI;
const DeleteRoundedIcon = craftercms.utils.constants.components.get('@mui/icons-material/DeleteRounded') && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get('@mui/icons-material/DeleteRounded'), 'default') ? craftercms.utils.constants.components.get('@mui/icons-material/DeleteRounded')['default'] : craftercms.utils.constants.components.get('@mui/icons-material/DeleteRounded');
const AddRoundedIcon = craftercms.utils.constants.components.get('@mui/icons-material/AddRounded') && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get('@mui/icons-material/AddRounded'), 'default') ? craftercms.utils.constants.components.get('@mui/icons-material/AddRounded')['default'] : craftercms.utils.constants.components.get('@mui/icons-material/AddRounded');
const ExpandMoreRoundedIcon = craftercms.utils.constants.components.get('@mui/icons-material/ExpandMoreRounded') && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get('@mui/icons-material/ExpandMoreRounded'), 'default') ? craftercms.utils.constants.components.get('@mui/icons-material/ExpandMoreRounded')['default'] : craftercms.utils.constants.components.get('@mui/icons-material/ExpandMoreRounded');
const DragIndicatorRoundedIcon = craftercms.utils.constants.components.get('@mui/icons-material/DragIndicatorRounded') && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get('@mui/icons-material/DragIndicatorRounded'), 'default') ? craftercms.utils.constants.components.get('@mui/icons-material/DragIndicatorRounded')['default'] : craftercms.utils.constants.components.get('@mui/icons-material/DragIndicatorRounded');
const UnfoldMoreRoundedIcon = craftercms.utils.constants.components.get('@mui/icons-material/UnfoldMoreRounded') && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get('@mui/icons-material/UnfoldMoreRounded'), 'default') ? craftercms.utils.constants.components.get('@mui/icons-material/UnfoldMoreRounded')['default'] : craftercms.utils.constants.components.get('@mui/icons-material/UnfoldMoreRounded');
const UnfoldLessRoundedIcon = craftercms.utils.constants.components.get('@mui/icons-material/UnfoldLessRounded') && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get('@mui/icons-material/UnfoldLessRounded'), 'default') ? craftercms.utils.constants.components.get('@mui/icons-material/UnfoldLessRounded')['default'] : craftercms.utils.constants.components.get('@mui/icons-material/UnfoldLessRounded');
const ArticleRoundedIcon = craftercms.utils.constants.components.get('@mui/icons-material/ArticleRounded') && Object.prototype.hasOwnProperty.call(craftercms.utils.constants.components.get('@mui/icons-material/ArticleRounded'), 'default') ? craftercms.utils.constants.components.get('@mui/icons-material/ArticleRounded')['default'] : craftercms.utils.constants.components.get('@mui/icons-material/ArticleRounded');

const { useTheme: useTheme$1 } = craftercms.libs.MaterialUI;
const FormControl = craftercms.libs.MaterialUI.FormControl && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.FormControl, 'default') ? craftercms.libs.MaterialUI.FormControl['default'] : craftercms.libs.MaterialUI.FormControl;
const InputLabel = craftercms.libs.MaterialUI.InputLabel && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.InputLabel, 'default') ? craftercms.libs.MaterialUI.InputLabel['default'] : craftercms.libs.MaterialUI.InputLabel;
const Radio = craftercms.libs.MaterialUI.Radio && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Radio, 'default') ? craftercms.libs.MaterialUI.Radio['default'] : craftercms.libs.MaterialUI.Radio;
const RadioGroup = craftercms.libs.MaterialUI.RadioGroup && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.RadioGroup, 'default') ? craftercms.libs.MaterialUI.RadioGroup['default'] : craftercms.libs.MaterialUI.RadioGroup;
const Select = craftercms.libs.MaterialUI.Select && Object.prototype.hasOwnProperty.call(craftercms.libs.MaterialUI.Select, 'default') ? craftercms.libs.MaterialUI.Select['default'] : craftercms.libs.MaterialUI.Select;
const ToolsPanelListItemButton = craftercms.components.ToolsPanelListItemButton && Object.prototype.hasOwnProperty.call(craftercms.components.ToolsPanelListItemButton, 'default') ? craftercms.components.ToolsPanelListItemButton['default'] : craftercms.components.ToolsPanelListItemButton;

/*
 * Copyright (C) 2007-2022 Crafter Software Corporation. All Rights Reserved.
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Lesser General Public License version 3 as published by
 * the Free Software Foundation.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU Lesser General Public License for more details.
 *
 * You should have received a copy of the GNU Lesser General Public License
 * along with this program.  If not, see <http://www.gnu.org/licenses/>.
 */

function useActiveSiteId() {
  return useSelector((state) => state.sites.active);
}

/*
 * Content Model Manager - API client and shared model types.
 */
/** Fragments are deferred: they do not map to a current concept in Studio's form engine. */
var FRAGMENTS_ENABLED = false;
var base = function (siteId) {
    return "/studio/api/2/plugin/".concat(encodeURIComponent(siteId), "/script/plugins/org/rd/plugin/contentmodel/content-model");
};
function unwrap(obs) {
    return obs.pipe(map(function (r) {
        var body = r && typeof r === 'object' && 'response' in r && ('xhr' in r || 'status' in r) ? r.response : r;
        if (body && typeof body === 'object' && body.result !== undefined) {
            return body.result;
        }
        return body;
    }));
}
function apiGet(siteId, params) {
    var q = new URLSearchParams(params).toString();
    return unwrap(get$2("".concat(base(siteId), "?").concat(q)));
}
function apiPost(siteId, body) {
    return unwrap(postJSON(base(siteId), body));
}
function errorMessage(e) {
    var _a, _b, _c;
    var body = e === null || e === void 0 ? void 0 : e.response;
    if (body && typeof body === 'object') {
        if ((_a = body.result) === null || _a === void 0 ? void 0 : _a.error)
            return String(body.result.error);
        if ((_b = body.result) === null || _b === void 0 ? void 0 : _b.message)
            return String(body.result.message);
        if ((_c = body.response) === null || _c === void 0 ? void 0 : _c.message)
            return String(body.response.message);
        if (body.error)
            return String(body.error);
        if (body.message)
            return String(body.message);
    }
    return (e === null || e === void 0 ? void 0 : e.message) ? String(e.message) : 'Request failed';
}
function errorBody(e) {
    var _a, _b;
    var body = e === null || e === void 0 ? void 0 : e.response;
    if (body && typeof body === 'object') {
        return (_b = (_a = body.result) !== null && _a !== void 0 ? _a : body.response) !== null && _b !== void 0 ? _b : body;
    }
    return null;
}
var SUFFIXES = {
    string: '_s',
    text: '_t',
    html: '_html',
    int: '_i',
    long: '_l',
    float: '_f',
    double: '_d',
    boolean: '_b',
    date: '_dt',
    time: '_to',
    object: '_o'
};
function xmlIdOf(f) {
    var _a;
    if (f.control === 'file-name' || ['internal-name', 'file-name', 'disabled', 'placeInNav'].includes(f.id))
        return f.id;
    return f.id + ((_a = SUFFIXES[f.primitive]) !== null && _a !== void 0 ? _a : '');
}
function emptyField() {
    return {
        id: '',
        label: '',
        description: '',
        help: '',
        primitive: 'string',
        control: 'input',
        defaultValue: '',
        required: false,
        constraints: {},
        properties: {},
        allowedTypes: [],
        itemMode: 'shared',
        repoPath: '',
        options: [],
        members: []
    };
}

/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
/* global Reflect, Promise, SuppressedError, Symbol, Iterator */

var extendStatics = function(d, b) {
    extendStatics = Object.setPrototypeOf ||
        ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
        function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
    return extendStatics(d, b);
};

function __extends(d, b) {
    if (typeof b !== "function" && b !== null)
        throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
    extendStatics(d, b);
    function __() { this.constructor = d; }
    d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}

var __assign = function() {
    __assign = Object.assign || function __assign(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};

function __spreadArray(to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
}

typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
    var e = new Error(message);
    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};

function Icon(_a) {
    var children = _a.children;
    return jsx(React.Suspense, { fallback: null, children: children });
}
function IssueList(_a) {
    var issues = _a.issues, title = _a.title;
    if (!issues || issues.length === 0)
        return null;
    return (jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', gap: '6px' }, children: [title && (jsx(Typography, { variant: "subtitle2", component: "h3", children: title })), issues.map(function (i, idx) { return (jsxs(Alert, { severity: i.level === 'error' ? 'error' : 'warning', sx: { py: 0 }, children: [i.message, i.paths && i.paths.length > 1 && (jsx(Box, { component: "ul", sx: { m: 0, pl: '18px' }, children: i.paths.map(function (p, k) { return (jsx("li", { children: p.join(' › ') }, k)); }) }))] }, idx)); })] }));
}
function MemberChip(_a) {
    var member = _a.member, fields = _a.fields;
    if (member.kind === 'fragment') {
        return jsx(Chip, { size: "small", color: "secondary", variant: "outlined", label: "Fragment \u00B7 ".concat(member.ref) });
    }
    var f = fields.find(function (x) { return x.id === member.ref; });
    return jsx(Chip, { size: "small", variant: "outlined", label: f ? f.id : member.ref });
}
/** Ordered list of field/fragment members with add, reorder and remove. Used by fragments, repeat groups and type sections. */
function MemberListEditor(props) {
    var _a;
    var members = props.members, fields = props.fields, fragments = props.fragments, onChange = props.onChange, disabled = props.disabled;
    var _b = React.useState(''), pick = _b[0], setPick = _b[1];
    var move = function (i, d) {
        var _a;
        var next = members.slice();
        var j = i + d;
        if (j < 0 || j >= next.length)
            return;
        _a = [next[j], next[i]], next[i] = _a[0], next[j] = _a[1];
        onChange(next);
    };
    var add = function () {
        if (!pick)
            return;
        var _a = pick.split(':'), kind = _a[0], rest = _a.slice(1);
        onChange(__spreadArray(__spreadArray([], members, true), [{ kind: kind, ref: rest.join(':') }], false));
        setPick('');
    };
    var fieldChoices = fields.filter(function (f) { return props.allowRepeatFields !== false || f.control !== 'repeat'; });
    fragments.filter(function (f) { var _a; return !((_a = props.excludeFragments) !== null && _a !== void 0 ? _a : []).includes(f.id); });
    return (jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', gap: '6px' }, children: [members.length === 0 && (jsx(Typography, { variant: "body2", color: "text.secondary", children: (_a = props.emptyText) !== null && _a !== void 0 ? _a : ('No fields yet.') })), members.map(function (m, i) {
                var _a, _b;
                var f = m.kind === 'field' ? fields.find(function (x) { return x.id === m.ref; }) : undefined;
                var fr = m.kind === 'fragment' ? fragments.find(function (x) { return x.id === m.ref; }) : undefined;
                var missing = m.kind === 'field' ? !f : !fr;
                return (jsxs(Paper, { variant: "outlined", sx: { px: '10px', py: '6px', display: 'flex', alignItems: 'center', gap: '8px', borderStyle: m.kind === 'fragment' ? 'dashed' : 'solid' }, children: [jsx(MemberChip, { member: m, fields: fields }), jsxs(Typography, { variant: "body2", sx: { flexGrow: 1 }, color: missing ? 'error' : 'text.primary', children: [missing ? "Missing ".concat(m.kind, " \"").concat(m.ref, "\"") : m.kind === 'field' ? f.label : fr.label, (f === null || f === void 0 ? void 0 : f.control) === 'repeat' && (jsxs(Typography, { component: "span", variant: "caption", color: "text.secondary", children: [' ', "\u00B7 repeat of ", ((_a = f.members) !== null && _a !== void 0 ? _a : []).length, " member(s)"] })), (f === null || f === void 0 ? void 0 : f.control) === 'node-selector' && (jsxs(Typography, { component: "span", variant: "caption", color: "text.secondary", children: [' ', "\u00B7 ", ((_b = f.allowedTypes) !== null && _b !== void 0 ? _b : []).join(', ')] }))] }), jsx(Tooltip, { title: "Move up", children: jsx("span", { children: jsx(IconButton, { size: "small", disabled: disabled || i === 0, onClick: function () { return move(i, -1); }, "aria-label": "Move up", children: jsx(Icon, { children: jsx(ArrowUpwardRoundedIcon, { fontSize: "small" }) }) }) }) }), jsx(Tooltip, { title: "Move down", children: jsx("span", { children: jsx(IconButton, { size: "small", disabled: disabled || i === members.length - 1, onClick: function () { return move(i, 1); }, "aria-label": "Move down", children: jsx(Icon, { children: jsx(ArrowDownwardRoundedIcon, { fontSize: "small" }) }) }) }) }), jsx(Tooltip, { title: "Remove", children: jsx("span", { children: jsx(IconButton, { size: "small", disabled: disabled, onClick: function () { return onChange(members.filter(function (_, k) { return k !== i; })); }, "aria-label": "Remove", children: jsx(Icon, { children: jsx(DeleteOutlineRoundedIcon, { fontSize: "small" }) }) }) }) })] }, "".concat(m.kind, ":").concat(m.ref, ":").concat(i)));
            }), !disabled && (jsxs(Box, { sx: { display: 'flex', alignItems: 'center', gap: '8px' }, children: [jsxs(TextField, { select: true, size: "small", label: 'Add field', value: pick, onChange: function (e) { return setPick(e.target.value); }, sx: { minWidth: 280 }, children: [fieldChoices.map(function (f) { return (jsxs(MenuItem, { value: "field:".concat(f.id), children: [f.id, " \u00B7 ", f.label, f.control === 'repeat' ? ' (repeat)' : ''] }, "field:".concat(f.id))); }), FRAGMENTS_ENABLED] }), jsx(Button, { size: "small", variant: "outlined", onClick: add, disabled: !pick, children: "Add" })] }))] }));
}
/** Impact shown before a save is confirmed: affected types, fragments, repeat groups and target projects. */
function ImpactSummary(_a) {
    var result = _a.result;
    var im = result.impact;
    return (jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', gap: '8px' }, children: [jsxs(Typography, { variant: "body2", children: [result.isNew ? 'Creating' : 'Saving', " ", result.kind, " ", jsx("b", { children: result.id }), " affects:"] }), jsxs(Box, { sx: { display: 'flex', flexWrap: 'wrap', gap: '6px' }, children: [im.types.length === 0 && jsx(Chip, { size: "small", label: "No types" }), im.types.map(function (t) { return (jsx(Chip, { size: "small", color: "primary", variant: "outlined", label: t }, t)); })] }), im.fragments.length > 0 && (jsxs(Typography, { variant: "body2", color: "text.secondary", children: ["Through fragments: ", im.fragments.join(', ')] })), im.repeats.length > 0 && (jsxs(Typography, { variant: "body2", color: "text.secondary", children: ["Through repeat groups: ", im.repeats.join(', ')] })), jsx(TargetList, { targets: im.targets }), result.newErrors && result.newErrors.length > 0 && jsx(IssueList, { issues: result.newErrors, title: "This change would cause errors" })] }));
}
function TargetList(_a) {
    var targets = _a.targets;
    if (!targets || targets.length === 0) {
        return (jsx(Typography, { variant: "body2", color: "text.secondary", children: "No target projects have received these types yet." }));
    }
    return (jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', gap: '4px' }, children: [jsx(Typography, { variant: "body2", children: "Target projects that received affected types (push them from Publish):" }), targets.map(function (t) { return (jsxs(Typography, { variant: "body2", sx: { pl: '12px' }, children: [jsx("b", { children: t.targetSite }), ": ", t.types.join(', ')] }, t.targetSite)); })] }));
}
function DiffView(_a) {
    var lines = _a.lines;
    if (!lines || lines.length === 0) {
        return (jsx(Typography, { variant: "caption", color: "text.secondary", children: "No differences." }));
    }
    return (jsx(Box, { component: "pre", sx: {
            m: 0,
            p: '8px',
            fontSize: 12,
            fontFamily: 'monospace',
            maxHeight: 320,
            overflow: 'auto',
            bgcolor: 'action.hover',
            borderRadius: 1
        }, children: lines.map(function (l, i) { return (jsxs(Box, { component: "div", sx: {
                whiteSpace: 'pre',
                bgcolor: l.op === '+' ? 'success.light' : l.op === '-' ? 'error.light' : 'transparent',
                color: l.op === ' ' ? 'text.secondary' : 'text.primary'
            }, children: [l.op, " ", l.text] }, i)); }) }));
}
var ErrorBoundary = /** @class */ (function (_super) {
    __extends(ErrorBoundary, _super);
    function ErrorBoundary(props) {
        var _this = _super.call(this, props) || this;
        _this.state = { error: null };
        return _this;
    }
    ErrorBoundary.getDerivedStateFromError = function (error) {
        return { error: error };
    };
    ErrorBoundary.prototype.componentDidCatch = function (error) {
        console.error('[ContentModelManager] ' + this.props.name + ' crashed:', error);
    };
    ErrorBoundary.prototype.render = function () {
        var _this = this;
        if (this.state.error) {
            return (jsxs(Alert, { severity: "error", sx: { m: 2 }, action: jsx(Button, { size: "small", color: "inherit", onClick: function () { return _this.setState({ error: null }); }, children: "Retry" }), children: [jsxs(Typography, { variant: "subtitle2", children: [this.props.name, " failed to render"] }), jsx(Typography, { variant: "body2", sx: { fontFamily: 'monospace', whiteSpace: 'pre-wrap' }, children: this.state.error.message || String(this.state.error) })] }));
        }
        return this.props.children;
    };
    return ErrorBoundary;
}(React.Component));

var STUDIO_PROPERTY_DESCRIPTORS = {
    "auto-filename": {
        "properties": [],
        "constraints": []
    },
    "aws-file-upload": {
        "properties": [
            {
                "key": "profile_id",
                "label": "Profile ID",
                "type": "string",
                "defaultValue": "s3-default"
            }
        ],
        "constraints": []
    },
    "checkbox": {
        "properties": [
            {
                "key": "readonly",
                "label": "Read Only",
                "type": "boolean"
            }
        ],
        "constraints": []
    },
    "checkbox-group": {
        "properties": [
            {
                "key": "datasource",
                "label": "Data Source",
                "type": "datasource"
            },
            {
                "key": "selectAll",
                "label": "Show select all",
                "type": "boolean"
            },
            {
                "key": "listDirection",
                "label": "List Direction",
                "type": "select",
                "defaultValue": "[\n\t\t\t\t{\n\t\t\t\t\t\"value\": \"horizontal\",\n\t\t\t\t\t\"label\": \"Horizontal\",\n\t\t\t\t\t\"selected\": true\n\t\t\t\t},\n\t\t\t\t{\n\t\t\t\t\t\"value\": \"vertical\",\n\t\t\t\t\t\"label\": \"Vertical\",\n\t\t\t\t\t\"selected\": false\n\t\t\t\t}\n\t\t\t]",
                "choices": [
                    {
                        "value": "horizontal",
                        "label": "Horizontal"
                    },
                    {
                        "value": "vertical",
                        "label": "Vertical"
                    }
                ]
            },
            {
                "key": "readonly",
                "label": "Read Only",
                "type": "boolean"
            }
        ],
        "constraints": [
            {
                "key": "minSize",
                "label": "Minimum Selected",
                "type": "int",
                "description": "Enter 0 or leave blank for no minimum."
            }
        ]
    },
    "date-time": {
        "properties": [
            {
                "key": "showDate",
                "label": "Show Date",
                "type": "boolean",
                "defaultValue": true
            },
            {
                "key": "showTime",
                "label": "Show Time",
                "type": "boolean",
                "defaultValue": false
            },
            {
                "key": "showClear",
                "label": "Show Clear",
                "type": "boolean"
            },
            {
                "key": "showNowLink",
                "label": "Show Now Link",
                "type": "boolean"
            },
            {
                "key": "populate",
                "label": "Populated",
                "type": "boolean",
                "defaultValue": true
            },
            {
                "key": "allowPastDate",
                "label": "Allow Past Date",
                "type": "boolean"
            },
            {
                "key": "populateDateExp",
                "label": "Populate Expression",
                "type": "date-time-expression-input",
                "defaultValue": "now"
            },
            {
                "key": "useCustomTimezone",
                "label": "Use Custom Timezone",
                "type": "boolean"
            },
            {
                "key": "readonly",
                "label": "Read Only",
                "type": "boolean"
            },
            {
                "key": "readonlyEdit",
                "label": "Read Only on Edit",
                "type": "boolean"
            }
        ],
        "constraints": []
    },
    "disabled": {
        "properties": [
            {
                "key": "readonly",
                "label": "Read Only",
                "type": "boolean"
            }
        ],
        "constraints": []
    },
    "dropdown": {
        "properties": [
            {
                "key": "datasource",
                "label": "Data Source",
                "type": "datasource"
            },
            {
                "key": "emptyvalue",
                "label": "Allow Empty Value",
                "type": "boolean"
            },
            {
                "key": "readonly",
                "label": "Read Only",
                "type": "boolean"
            }
        ],
        "constraints": []
    },
    "file-name": {
        "properties": [
            {
                "key": "maxlength",
                "label": "Max Length",
                "type": "int",
                "defaultValue": 50
            },
            {
                "key": "readonly",
                "label": "Read Only",
                "type": "boolean"
            },
            {
                "key": "allowEditWithoutWarning",
                "label": "Allow Edit Without Warning",
                "type": "boolean"
            }
        ],
        "constraints": []
    },
    "forcehttps": {
        "properties": [
            {
                "key": "readonly",
                "label": "Read Only",
                "type": "boolean"
            }
        ],
        "constraints": []
    },
    "image-picker": {
        "properties": [
            {
                "key": "width",
                "label": "Width",
                "type": "range",
                "defaultValue": "{ \"exact\": \"\", \"min\": \"\", \"max\": \"\" }"
            },
            {
                "key": "height",
                "label": "Height",
                "type": "range",
                "defaultValue": "{ \"exact\": \"\", \"min\": \"\", \"max\": \"\" }"
            },
            {
                "key": "thumbnailWidth",
                "label": "Thumbnail Width",
                "type": "int"
            },
            {
                "key": "thumbnailHeight",
                "label": "Thumbnail Height",
                "type": "int"
            },
            {
                "key": "imageManager",
                "label": "Data Source",
                "type": "datasource"
            },
            {
                "key": "readonly",
                "label": "Read Only",
                "type": "boolean"
            }
        ],
        "constraints": []
    },
    "input": {
        "properties": [
            {
                "key": "maxlength",
                "label": "Max Length",
                "type": "int",
                "defaultValue": 50
            },
            {
                "key": "readonly",
                "label": "Read Only",
                "type": "boolean"
            },
            {
                "key": "tokenize",
                "label": "Tokenize for Indexing",
                "type": "boolean"
            },
            {
                "key": "escapeContent",
                "label": "Escape Content",
                "type": "boolean"
            }
        ],
        "constraints": [
            {
                "key": "pattern",
                "label": "Match Pattern",
                "type": "string",
                "defaultValue": ""
            }
        ]
    },
    "internal-name": {
        "properties": [
            {
                "key": "maxlength",
                "label": "Max Length",
                "type": "int",
                "defaultValue": 50
            },
            {
                "key": "readonly",
                "label": "Read Only",
                "type": "boolean"
            },
            {
                "key": "tokenize",
                "label": "Tokenize for Indexing",
                "type": "boolean"
            },
            {
                "key": "escapeContent",
                "label": "Escape Content",
                "type": "boolean"
            }
        ],
        "constraints": [
            {
                "key": "pattern",
                "label": "Match Pattern",
                "type": "string",
                "defaultValue": ""
            }
        ]
    },
    "label": {
        "properties": [
            {
                "key": "text",
                "label": "Text",
                "type": "multiline"
            }
        ],
        "constraints": []
    },
    "locale-selector": {
        "properties": [
            {
                "key": "readonly",
                "label": "Read Only",
                "type": "boolean"
            }
        ],
        "constraints": []
    },
    "node-selector": {
        "properties": [
            {
                "key": "minSize",
                "label": "Minimum Size",
                "type": "int"
            },
            {
                "key": "maxSize",
                "label": "Maximum Size",
                "type": "int",
                "description": "Leave blank for no maximum. The value must be an integer of 1 or more."
            },
            {
                "key": "itemManager",
                "label": "Item Manager",
                "type": "datasource"
            },
            {
                "key": "readonly",
                "label": "Read Only",
                "type": "boolean"
            },
            {
                "key": "disableFlattening",
                "label": "Disable Flattening for Search",
                "type": "boolean"
            },
            {
                "key": "useSingleValueFilename",
                "label": "Use single value filename (backward compat)",
                "type": "boolean"
            },
            {
                "key": "useMVS",
                "label": "Use _mvs postfix (backward compat)",
                "type": "boolean"
            }
        ],
        "constraints": [
            {
                "key": "allowDuplicates",
                "label": "Allow Duplicates",
                "type": "boolean"
            }
        ]
    },
    "numeric-input": {
        "properties": [
            {
                "key": "maxValue",
                "label": "Maximum Value",
                "type": "int"
            },
            {
                "key": "minValue",
                "label": "Minimum Value",
                "type": "int"
            },
            {
                "key": "readonly",
                "label": "Read Only",
                "type": "boolean"
            },
            {
                "key": "tokenize",
                "label": "Tokenize for Indexing",
                "type": "boolean"
            }
        ],
        "constraints": [
            {
                "key": "pattern",
                "label": "Match Pattern",
                "type": "string"
            }
        ]
    },
    "page-nav-order": {
        "properties": [
            {
                "key": "readonly",
                "label": "Read Only",
                "type": "boolean"
            }
        ],
        "constraints": []
    },
    "repeat": {
        "properties": [
            {
                "key": "minOccurs",
                "label": "Minimum Occurrences",
                "type": "int",
                "defaultValue": 0,
                "description": "Enter 0 or leave blank for no minimum."
            },
            {
                "key": "maxOccurs",
                "label": "Maximum Occurrences",
                "type": "string",
                "defaultValue": "*",
                "description": "Use '*' or leave blank for no maximum. Any other value must be an integer of 1 or more."
            }
        ],
        "constraints": []
    },
    "rte": {
        "properties": [
            {
                "key": "height",
                "label": "Height",
                "type": "int"
            },
            {
                "key": "maxlength",
                "label": "Max Length",
                "type": "int"
            },
            {
                "key": "autoGrow",
                "label": "Auto Grow",
                "type": "boolean"
            },
            {
                "key": "enableSpellCheck",
                "label": "Enable Spell Check",
                "type": "boolean",
                "defaultValue": true
            },
            {
                "key": "rteConfiguration",
                "label": "RTE Configuration",
                "type": "string",
                "defaultValue": "generic"
            },
            {
                "key": "imageManager",
                "label": "Image Manager",
                "type": "datasource"
            },
            {
                "key": "videoManager",
                "label": "Video Manager",
                "type": "datasource"
            },
            {
                "key": "audioManager",
                "label": "Audio Manager",
                "type": "datasource"
            },
            {
                "key": "fileManager",
                "label": "File Manager",
                "type": "datasource"
            },
            {
                "key": "addMedia",
                "label": "Add Media",
                "type": "boolean",
                "defaultValue": true
            }
        ],
        "constraints": []
    },
    "textarea": {
        "properties": [
            {
                "key": "rows",
                "label": "Rows",
                "type": "int",
                "defaultValue": 5
            },
            {
                "key": "maxlength",
                "label": "Maximum Length",
                "type": "int",
                "defaultValue": 100000
            },
            {
                "key": "allowResize",
                "label": "Allow Resize",
                "type": "boolean",
                "defaultValue": true
            },
            {
                "key": "readonly",
                "label": "Read Only",
                "type": "boolean"
            },
            {
                "key": "escapeContent",
                "label": "Escape Content",
                "type": "boolean"
            }
        ],
        "constraints": []
    },
    "time": {
        "properties": [
            {
                "key": "showClear",
                "label": "Show Clear",
                "type": "boolean"
            },
            {
                "key": "showNowLink",
                "label": "Show Now Link",
                "type": "boolean"
            },
            {
                "key": "populate",
                "label": "Populated",
                "type": "boolean",
                "defaultValue": true
            },
            {
                "key": "populateDateExp",
                "label": "Populate Expression",
                "type": "date-time-expression-input",
                "defaultValue": "now"
            },
            {
                "key": "useCustomTimezone",
                "label": "Use Custom Timezone",
                "type": "boolean"
            },
            {
                "key": "readonly",
                "label": "Read Only",
                "type": "boolean"
            },
            {
                "key": "readonlyEdit",
                "label": "Read Only on Edit",
                "type": "boolean"
            }
        ],
        "constraints": []
    },
    "transcoded-video-picker": {
        "properties": [
            {
                "key": "videoManager",
                "label": "Data Source",
                "type": "datasource"
            },
            {
                "key": "readonly",
                "label": "Read Only",
                "type": "boolean"
            }
        ],
        "constraints": []
    },
    "uuid": {
        "properties": [
            {
                "key": "hidden",
                "label": "Hidden",
                "type": "boolean"
            }
        ],
        "constraints": []
    },
    "video-picker": {
        "properties": [
            {
                "key": "videoManager",
                "label": "Data Source",
                "type": "datasource"
            },
            {
                "key": "readonly",
                "label": "Read Only",
                "type": "boolean"
            }
        ],
        "constraints": []
    },
    "colorPicker": {
        "properties": [],
        "constraints": []
    },
    "expired-date": {
        "properties": [
            {
                "key": "showDate",
                "label": "Show Date",
                "type": "boolean",
                "defaultValue": true
            },
            {
                "key": "showTime",
                "label": "Show Time",
                "type": "boolean",
                "defaultValue": false
            },
            {
                "key": "showClear",
                "label": "Show Clear",
                "type": "boolean"
            },
            {
                "key": "showNowLink",
                "label": "Show Now Link",
                "type": "boolean"
            },
            {
                "key": "populate",
                "label": "Populated",
                "type": "boolean",
                "defaultValue": true
            },
            {
                "key": "allowPastDate",
                "label": "Allow Past Date",
                "type": "boolean",
                "defaultValue": false
            },
            {
                "key": "populateDateExp",
                "label": "Populate Expression",
                "type": "date-time-expression-input",
                "defaultValue": "now"
            },
            {
                "key": "useCustomTimezone",
                "label": "Use Custom Timezone",
                "type": "boolean"
            },
            {
                "key": "readonly",
                "label": "Read Only",
                "type": "boolean"
            },
            {
                "key": "readonlyEdit",
                "label": "Read Only on Edit",
                "type": "boolean"
            }
        ],
        "constraints": []
    },
    "input-email": {
        "properties": [
            {
                "key": "maxlength",
                "label": "Max Length",
                "type": "int",
                "defaultValue": 50
            },
            {
                "key": "readonly",
                "label": "Read Only",
                "type": "boolean"
            },
            {
                "key": "tokenized",
                "label": "Tokenize for Indexing",
                "type": "boolean"
            },
            {
                "key": "escapeContent",
                "label": "Escape Content",
                "type": "boolean"
            }
        ],
        "constraints": [
            {
                "key": "pattern",
                "label": "Match Pattern",
                "type": "string",
                "defaultValue": "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$"
            }
        ]
    },
    "input-link": {
        "properties": [
            {
                "key": "maxlength",
                "label": "Max Length",
                "type": "int",
                "defaultValue": 50
            },
            {
                "key": "readonly",
                "label": "Read Only",
                "type": "boolean"
            },
            {
                "key": "tokenized",
                "label": "Tokenize for Indexing",
                "type": "boolean"
            },
            {
                "key": "escapeContent",
                "label": "Escape Content",
                "type": "boolean"
            }
        ],
        "constraints": [
            {
                "key": "pattern",
                "label": "Match Pattern",
                "type": "string",
                "defaultValue": "^(https?://)?([a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,}(/\\S*)?$"
            }
        ]
    },
    "input-phone": {
        "properties": [
            {
                "key": "maxlength",
                "label": "Max Length",
                "type": "int",
                "defaultValue": 50
            },
            {
                "key": "readonly",
                "label": "Read Only",
                "type": "boolean"
            },
            {
                "key": "tokenized",
                "label": "Tokenize for Indexing",
                "type": "boolean"
            },
            {
                "key": "escapeContent",
                "label": "Escape Content",
                "type": "boolean"
            }
        ],
        "constraints": [
            {
                "key": "pattern",
                "label": "Match Pattern",
                "type": "string",
                "defaultValue": "^\\+?[0-9\\s\\-()]{7,20}$"
            }
        ]
    }
};
function getPropertyDescriptors(control) {
    return Object.prototype.hasOwnProperty.call(STUDIO_PROPERTY_DESCRIPTORS, control)
        ? STUDIO_PROPERTY_DESCRIPTORS[control]
        : { properties: [], constraints: [] };
}

var has = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); };
function put(o, k, v) {
    var next = __assign({}, o);
    Object.defineProperty(next, k, { value: v, enumerable: true, writable: true, configurable: true });
    return next;
}
function without(o, k) {
    var next = __assign({}, o);
    delete next[k];
    return next;
}
function jsonValue(v) {
    if (typeof v !== 'string')
        return v;
    var s = v.trim();
    if (s.startsWith('{') || s.startsWith('[')) {
        try {
            return JSON.parse(s);
        }
        catch (_a) {
            return v;
        }
    }
    return v;
}
function truthy(v) {
    return v === true || String(v).toLowerCase() === 'true';
}
function PropertyInput(props) {
    var _a, _b, _c;
    var d = props.descriptor, disabled = props.disabled, id = props.id, onChange = props.onChange;
    var value = props.value === undefined || props.value === null ? d.defaultValue : props.value;
    if (d.type === 'boolean') {
        return (jsx(FormControlLabel, { sx: { m: 0, justifyContent: 'space-between', width: '100%' }, labelPlacement: "start", control: jsx(Switch, { id: id, size: "small", checked: truthy(value !== null && value !== void 0 ? value : false), disabled: disabled, onChange: function (e) { return onChange(e.target.checked); } }), label: jsx(Typography, { variant: "body2", children: d.label }) }));
    }
    if (d.type === 'range') {
        var parsed = jsonValue(value);
        var isObject = parsed && typeof parsed === 'object' && !Array.isArray(parsed);
        var range_1 = isObject
            ? parsed
            : { exact: parsed === undefined || parsed === null ? '' : String(parsed), min: '', max: '' };
        var update_1 = function (k, v) {
            var _a;
            var next = __assign(__assign({}, range_1), (_a = {}, _a[k] = v, _a));
            if (k === 'exact' && v !== '') {
                next.min = '';
                next.max = '';
            }
            else if (k !== 'exact' && v !== '') {
                next.exact = '';
            }
            onChange(typeof value === 'object' && value !== null ? next : JSON.stringify(next));
        };
        return (jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', gap: '6px' }, children: [jsx(Typography, { variant: "body2", children: d.label }), jsx(Box, { sx: { display: 'flex', gap: '8px' }, children: ['exact', 'min', 'max'].map(function (k, i) {
                        var _a;
                        return (jsx(TextField, { id: i === 0 ? id : undefined, size: "small", type: "number", label: k === 'exact' ? 'Exact' : k === 'min' ? 'Min' : 'Max', value: (_a = range_1[k]) !== null && _a !== void 0 ? _a : '', disabled: disabled, onChange: function (e) { return update_1(k, e.target.value); }, sx: { flex: 1 } }, k));
                    }) })] }));
    }
    if (d.type === 'select') {
        var parsed_1 = jsonValue(value);
        var structured_1 = Array.isArray(parsed_1);
        var selected_1 = structured_1
            ? String((_b = ((_a = parsed_1.find(function (o) { return o && o.selected; })) !== null && _a !== void 0 ? _a : {}).value) !== null && _b !== void 0 ? _b : '')
            : String(parsed_1 !== null && parsed_1 !== void 0 ? parsed_1 : '');
        var choices = (_c = d.choices) !== null && _c !== void 0 ? _c : [];
        return (jsxs(TextField, { id: id, select: true, size: "small", fullWidth: true, label: d.label, value: selected_1, disabled: disabled, helperText: d.description, onChange: function (e) {
                var next = e.target.value;
                if (structured_1) {
                    var updated = parsed_1.map(function (o) { return (__assign(__assign({}, o), { selected: String(o.value) === next })); });
                    onChange(typeof value === 'string' ? JSON.stringify(updated) : updated);
                }
                else {
                    onChange(next);
                }
            }, children: [choices.some(function (c) { return c.value === selected_1; }) ? null : (jsx(MenuItem, { value: selected_1, children: selected_1 || '—' })), choices.map(function (c) { return (jsx(MenuItem, { value: c.value, children: c.label }, c.value)); })] }));
    }
    var multiline = d.type === 'multiline';
    return (jsx(TextField, { id: id, size: "small", fullWidth: true, type: d.type === 'int' ? 'number' : 'text', multiline: multiline, minRows: multiline ? 2 : undefined, label: d.label, value: value !== null && value !== void 0 ? value : '', disabled: disabled, helperText: d.description || (d.type === 'datasource' ? 'Data source ID' : undefined), onChange: function (e) {
            var v = e.target.value;
            if (d.type === 'int' && v !== '' && !Number.isNaN(Number(v)))
                onChange(Number(v));
            else
                onChange(v);
        } }));
}
function NestedValue(props) {
    var value = props.value, disabled = props.disabled, onChange = props.onChange;
    var array = Array.isArray(value);
    var entries = array ? value.map(function (v, i) { return [String(i), v]; }) : Object.entries(value);
    var change = function (k, v, remove) {
        if (remove === void 0) { remove = false; }
        if (array) {
            var next = value.slice();
            if (remove)
                next.splice(Number(k), 1);
            else
                next[Number(k)] = v;
            onChange(next);
        }
        else {
            onChange(remove ? without(value, k) : put(value, k, v));
        }
    };
    var _a = React.useState(''), newKey = _a[0], setNewKey = _a[1];
    return (jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', gap: '8px', pl: '12px', borderLeft: 1, borderColor: 'divider', width: '100%' }, children: [entries.map(function (_a) {
                var k = _a[0], v = _a[1];
                return (jsxs(Box, { sx: { display: 'flex', alignItems: 'center', gap: '8px' }, children: [array || disabled ? (jsx(Typography, { variant: "body2", color: "text.secondary", sx: { minWidth: '24px' }, children: array ? Number(k) + 1 : k })) : (jsx(NameInput, { name: k, exists: function (n) { return has(value, n); }, onRename: function (n) {
                                var next = {};
                                Object.entries(value).forEach(function (_a) {
                                    var old = _a[0], item = _a[1];
                                    Object.defineProperty(next, old === k ? n : old, {
                                        value: item,
                                        enumerable: true,
                                        writable: true,
                                        configurable: true
                                    });
                                });
                                onChange(next);
                            } })), jsx(GenericInput, { label: array ? 'Value' : k, value: v, disabled: disabled, onChange: function (next) { return change(k, next); } }), !disabled && (jsx(DeleteButton, { onClick: function () { return change(k, undefined, true); } }))] }, k));
            }), !disabled && (jsxs(Box, { sx: { display: 'flex', gap: '8px' }, children: [!array && (jsx(TextField, { size: "small", label: "Name", value: newKey, onChange: function (e) { return setNewKey(e.target.value); } })), jsx(Button, { size: "small", disabled: !array && (!newKey.trim() || has(value, newKey.trim())), onClick: function () {
                            if (array)
                                onChange(__spreadArray(__spreadArray([], value, true), [''], false));
                            else
                                onChange(put(value, newKey.trim(), ''));
                            setNewKey('');
                        }, children: "Add" })] }))] }));
}
function DeleteButton(props) {
    return (jsx(Tooltip, { title: "Remove", children: jsx(IconButton, { size: "small", "aria-label": "Remove property", onClick: props.onClick, children: jsx(DeleteOutlineRoundedIcon, { fontSize: "small" }) }) }));
}
function GenericInput(props) {
    var label = props.label, value = props.value, disabled = props.disabled, onChange = props.onChange;
    if (value !== null && typeof value === 'object') {
        return jsx(NestedValue, { value: value, disabled: disabled, onChange: onChange });
    }
    if (typeof value === 'boolean') {
        return (jsx(FormControlLabel, { sx: { m: 0, flex: 1 }, control: jsx(Switch, { size: "small", checked: value, disabled: disabled, onChange: function (e) { return onChange(e.target.checked); } }), label: value ? 'Yes' : 'No' }));
    }
    return (jsx(TextField, { size: "small", fullWidth: true, label: label, value: value !== null && value !== void 0 ? value : '', disabled: disabled, onChange: function (e) {
            var v = e.target.value;
            onChange(typeof value === 'number' && v !== '' && !Number.isNaN(Number(v)) ? Number(v) : v);
        } }));
}
function NameInput(props) {
    var _a = React.useState(props.name), name = _a[0], setName = _a[1];
    React.useEffect(function () { return setName(props.name); }, [props.name]);
    var commit = function () {
        var n = name.trim();
        if (!n || n === props.name) {
            setName(props.name);
            return;
        }
        if (props.exists(n)) {
            setName(props.name);
            return;
        }
        props.onRename(n);
    };
    return (jsx(TextField, { size: "small", label: "Property name", value: name, onChange: function (e) { return setName(e.target.value); }, onBlur: commit, onKeyDown: function (e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                commit();
            }
        }, sx: { flex: 1, minWidth: 0 } }));
}
function PropertiesPanel(props) {
    var _a;
    var control = props.control, _b = props.kind, kind = _b === void 0 ? 'properties' : _b, disabled = props.disabled, _c = props.overridden, overridden = _c === void 0 ? [] : _c;
    var value = (_a = props.value) !== null && _a !== void 0 ? _a : {};
    var descriptors = getPropertyDescriptors(control)[kind];
    var known = new Set(descriptors.map(function (d) { return d.key; }));
    var unknown = Object.keys(value).filter(function (k) { return !known.has(k) && !(kind === 'constraints' && k === 'required'); });
    var _d = React.useState(false), adding = _d[0], setAdding = _d[1];
    var _e = React.useState(''), newName = _e[0], setNewName = _e[1];
    var _f = React.useState(''), newValue = _f[0], setNewValue = _f[1];
    var change = function (k, v) { return props.onChange(put(value, k, v), k, v); };
    var remove = function (k) {
        if (props.onRemove)
            props.onRemove(k);
        else
            props.onChange(without(value, k), k, undefined);
    };
    var rename = function (k, n) {
        var next = {};
        Object.entries(value).forEach(function (_a) {
            var old = _a[0], v = _a[1];
            Object.defineProperty(next, old === k ? n : old, { value: v, enumerable: true, writable: true, configurable: true });
        });
        if (props.onRemove) ;
        props.onChange(next, n, value[k]);
    };
    var candidate = newName.trim();
    var addError = candidate && (known.has(candidate) || has(value, candidate)) ? 'This property already exists' : '';
    return (jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }, children: [descriptors.map(function (d, i) {
                var current = value[d.key];
                var parsed = jsonValue(current);
                var structuredLegacy = current !== null &&
                    typeof current === 'object' &&
                    d.type !== 'range' &&
                    d.type !== 'select';
                var invalidStructured = (d.type === 'range' && typeof current === 'string' && current.trim().startsWith('[') && Array.isArray(parsed));
                return (jsxs(Box, { children: [structuredLegacy || invalidStructured ? (jsxs(Box, { children: [jsx(Typography, { variant: "body2", sx: { mb: 1 }, children: d.label }), jsx(NestedValue, { value: parsed, disabled: disabled, onChange: function (v) { return change(d.key, v); } })] })) : (jsx(PropertyInput, { descriptor: d, value: current, disabled: disabled, id: i === 0 ? props.inputId : undefined, onChange: function (v) { return change(d.key, v); } })), props.onReset && overridden.indexOf(d.key) >= 0 && (jsxs(Typography, { variant: "caption", color: "text.secondary", children: ["Overridden for this type", !disabled && (jsxs(Fragment, { children: [' · ', jsx(Link, { component: "button", type: "button", variant: "caption", onClick: function () { return props.onReset(d.key); }, children: "Use library default" })] }))] }))] }, d.key));
            }), descriptors.length === 0 && unknown.length === 0 && (jsx(Typography, { variant: "body2", color: "text.secondary", children: kind === 'constraints' ? 'No additional constraints for this control.' : 'No additional properties for this control.' })), unknown.length > 0 && (jsxs(Fragment, { children: [jsx(Typography, { variant: "subtitle2", color: "text.secondary", children: kind === 'constraints' ? 'Other constraints' : 'Other properties' }), unknown.map(function (k) { return (jsxs(Box, { sx: { display: 'flex', alignItems: 'center', gap: '8px' }, children: [disabled ? (jsx(Typography, { variant: "body2", sx: { flex: 1 }, children: k })) : (jsx(NameInput, { name: k, exists: function (n) { return known.has(n) || has(value, n); }, onRename: function (n) { return rename(k, n); } })), jsx(Box, { sx: { flex: 1, minWidth: 0 }, children: jsx(GenericInput, { label: "Value", value: value[k], disabled: disabled, onChange: function (v) { return change(k, v); } }) }), !disabled && jsx(DeleteButton, { onClick: function () { return remove(k); } })] }, k)); })] })), !disabled &&
                (adding ? (jsxs(Box, { sx: { display: 'flex', gap: '8px', alignItems: 'flex-start', flexWrap: 'wrap' }, children: [jsx(TextField, { size: "small", autoFocus: true, label: "Property name", value: newName, error: !!addError, helperText: addError || undefined, onChange: function (e) { return setNewName(e.target.value); }, sx: { flex: 1, minWidth: '100px' } }), jsx(TextField, { size: "small", label: "Value", value: newValue, onChange: function (e) { return setNewValue(e.target.value); }, sx: { flex: 1, minWidth: '100px' } }), jsx(Button, { size: "small", disabled: !candidate || !!addError, onClick: function () {
                                change(candidate, newValue);
                                setNewName('');
                                setNewValue('');
                                setAdding(false);
                            }, children: "Add" }), jsx(Button, { size: "small", onClick: function () {
                                setAdding(false);
                                setNewName('');
                                setNewValue('');
                            }, children: "Cancel" })] })) : (jsx(Box, { children: jsx(Button, { size: "small", onClick: function () { return setAdding(true); }, children: kind === 'constraints' ? 'Add constraint' : 'Add property' }) })))] }));
}

/*
 * Content Model Manager - Studio 5 control catalog (all 29 built-in controls)
 * derived from Studio 5's ContentTypeManagement/descriptors/controls.
 *
 * Control-first: choosing a control determines the allowed primitives (and internal
 * OpenSearch suffix). Suffixes are never shown to the user.
 */
var PRIMITIVE_LABELS = {
    string: { label: 'Keyword (exact match)', hint: 'Indexed as an exact keyword for filtering and sorting' },
    text: { label: 'Text (full-text search)', hint: 'Tokenized for full-text search' },
    html: { label: 'HTML', hint: 'Rich HTML markup, indexed for full-text search' },
    int: { label: 'Integer', hint: '32-bit whole number' },
    long: { label: 'Long integer', hint: '64-bit whole number' },
    float: { label: 'Float', hint: 'Single-precision decimal number' },
    double: { label: 'Double', hint: 'Double-precision decimal number' },
    boolean: { label: 'Boolean', hint: 'True / false value' },
    date: { label: 'Date & Time', hint: 'ISO date/timestamp' },
    time: { label: 'Time', hint: 'Time of day' },
    object: { label: 'Structured items', hint: 'Nested array or item references' }
};
var CONTROL_CATEGORIES = [
    'Text & Content',
    'Choice & Boolean',
    'Numbers & Dates',
    'Media & Files',
    'Relations & Structure',
    'System & Page'
];
var readonlyProp = {
    key: 'readonly',
    label: 'Read Only',
    type: 'boolean',
    target: 'properties',
    defaultValue: false
};
var patternConstraint = {
    key: 'pattern',
    label: 'Match Pattern (regex)',
    type: 'string',
    target: 'constraints',
    defaultValue: ''
};
var dateTimeCommonProps = [
    { key: 'showDate', label: 'Show Date', type: 'boolean', target: 'properties', defaultValue: true },
    { key: 'showTime', label: 'Show Time', type: 'boolean', target: 'properties', defaultValue: false },
    { key: 'showClear', label: 'Show Clear', type: 'boolean', target: 'properties', defaultValue: false },
    { key: 'showNowLink', label: 'Show Now Link', type: 'boolean', target: 'properties', defaultValue: false },
    { key: 'populate', label: 'Populated', type: 'boolean', target: 'properties', defaultValue: true },
    { key: 'allowPastDate', label: 'Allow Past Date', type: 'boolean', target: 'properties', defaultValue: false },
    { key: 'populateDateExp', label: 'Populate Expression', type: 'string', target: 'properties', defaultValue: 'now', helperText: 'e.g. now, +1d, +1w' },
    { key: 'useCustomTimezone', label: 'Use Custom Timezone', type: 'boolean', target: 'properties', defaultValue: false },
    readonlyProp,
    { key: 'readonlyEdit', label: 'Read Only on Edit', type: 'boolean', target: 'properties', defaultValue: false }
];
var STUDIO_CONTROLS = [
    {
        id: 'input',
        label: 'Input',
        category: 'Text & Content',
        description: 'Single-line text field',
        primitives: ['string', 'text'],
        supportsRequired: true,
        properties: [
            { key: 'maxlength', label: 'Max Length', type: 'int', target: 'properties', defaultValue: 50 },
            { key: 'size', label: 'Display Size', type: 'int', target: 'properties', defaultValue: 50 },
            readonlyProp,
            { key: 'tokenize', label: 'Tokenize for Indexing', type: 'boolean', target: 'properties', defaultValue: false },
            { key: 'escapeContent', label: 'Escape Content', type: 'boolean', target: 'properties', defaultValue: false }
        ],
        constraints: [patternConstraint]
    },
    {
        id: 'textarea',
        label: 'Text Area',
        category: 'Text & Content',
        description: 'Multi-line plain text field',
        primitives: ['text', 'string'],
        supportsRequired: true,
        properties: [
            { key: 'rows', label: 'Rows', type: 'int', target: 'properties', defaultValue: 5 },
            { key: 'cols', label: 'Columns', type: 'int', target: 'properties', defaultValue: 50 },
            { key: 'maxlength', label: 'Maximum Length', type: 'int', target: 'properties', defaultValue: 100000 },
            { key: 'allowResize', label: 'Allow Resize', type: 'boolean', target: 'properties', defaultValue: true },
            readonlyProp,
            { key: 'escapeContent', label: 'Escape Content', type: 'boolean', target: 'properties', defaultValue: false }
        ],
        constraints: [patternConstraint]
    },
    {
        id: 'rte',
        label: 'Rich Text Editor',
        category: 'Text & Content',
        description: 'Formatted HTML editor',
        primitives: ['html'],
        supportsRequired: true,
        properties: [
            { key: 'rteConfiguration', label: 'RTE Configuration', type: 'string', target: 'properties', defaultValue: 'generic' },
            { key: 'height', label: 'Height (px)', type: 'int', target: 'properties', defaultValue: '' },
            { key: 'maxlength', label: 'Max Length', type: 'int', target: 'properties', defaultValue: '' },
            { key: 'autoGrow', label: 'Auto Grow', type: 'boolean', target: 'properties', defaultValue: false },
            { key: 'enableSpellCheck', label: 'Enable Spell Check', type: 'boolean', target: 'properties', defaultValue: true },
            { key: 'addMedia', label: 'Add Media', type: 'boolean', target: 'properties', defaultValue: true },
            { key: 'imageManager', label: 'Image Manager Data Source', type: 'datasource', target: 'properties', defaultValue: '', helperText: 'Leave blank for default image data sources' },
            { key: 'videoManager', label: 'Video Manager Data Source', type: 'datasource', target: 'properties', defaultValue: '' },
            { key: 'audioManager', label: 'Audio Manager Data Source', type: 'datasource', target: 'properties', defaultValue: '' },
            { key: 'fileManager', label: 'File Manager Data Source', type: 'datasource', target: 'properties', defaultValue: '' }
        ],
        constraints: []
    },
    {
        id: 'input-email',
        label: 'Input - Email',
        category: 'Text & Content',
        description: 'Email address input with validation pattern',
        primitives: ['string'],
        supportsRequired: true,
        properties: [
            { key: 'maxlength', label: 'Max Length', type: 'int', target: 'properties', defaultValue: 50 },
            readonlyProp,
            { key: 'tokenized', label: 'Tokenize for Indexing', type: 'boolean', target: 'properties', defaultValue: false },
            { key: 'escapeContent', label: 'Escape Content', type: 'boolean', target: 'properties', defaultValue: false }
        ],
        constraints: [__assign(__assign({}, patternConstraint), { defaultValue: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$' })]
    },
    {
        id: 'input-link',
        label: 'Input - Link',
        category: 'Text & Content',
        description: 'URL / link input with validation pattern',
        primitives: ['string'],
        supportsRequired: true,
        properties: [
            { key: 'maxlength', label: 'Max Length', type: 'int', target: 'properties', defaultValue: 50 },
            readonlyProp,
            { key: 'tokenized', label: 'Tokenize for Indexing', type: 'boolean', target: 'properties', defaultValue: false },
            { key: 'escapeContent', label: 'Escape Content', type: 'boolean', target: 'properties', defaultValue: false }
        ],
        constraints: [__assign(__assign({}, patternConstraint), { defaultValue: '^(https?://)?([a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,}(/.*)?$' })]
    },
    {
        id: 'input-phone',
        label: 'Input - Phone',
        category: 'Text & Content',
        description: 'Phone number input with validation pattern',
        primitives: ['string'],
        supportsRequired: true,
        properties: [
            { key: 'maxlength', label: 'Max Length', type: 'int', target: 'properties', defaultValue: 50 },
            readonlyProp,
            { key: 'tokenized', label: 'Tokenize for Indexing', type: 'boolean', target: 'properties', defaultValue: false },
            { key: 'escapeContent', label: 'Escape Content', type: 'boolean', target: 'properties', defaultValue: false }
        ],
        constraints: [__assign(__assign({}, patternConstraint), { defaultValue: '^\\+?[0-9\\s\\-()]{7,}$' })]
    },
    {
        id: 'label',
        label: 'Label',
        category: 'Text & Content',
        description: 'Static informational text displayed inside the form',
        primitives: ['string'],
        supportsRequired: false,
        properties: [{ key: 'text', label: 'Label Text', type: 'multiline', target: 'properties', defaultValue: '' }],
        constraints: []
    },
    {
        id: 'colorPicker',
        label: 'Color Picker',
        category: 'Text & Content',
        description: 'Color swatch / hex value picker',
        primitives: ['string'],
        supportsRequired: false,
        properties: [],
        constraints: []
    },
    {
        id: 'uuid',
        label: 'UUID',
        category: 'Text & Content',
        description: 'Auto-generated universally unique identifier',
        primitives: ['string'],
        supportsRequired: false,
        properties: [{ key: 'hidden', label: 'Hidden', type: 'boolean', target: 'properties', defaultValue: false }],
        constraints: []
    },
    {
        id: 'checkbox',
        label: 'Checkbox',
        category: 'Choice & Boolean',
        description: 'Single true/false toggle',
        primitives: ['boolean'],
        supportsRequired: true,
        properties: [readonlyProp],
        constraints: []
    },
    {
        id: 'checkbox-group',
        label: 'Grouped Checkboxes',
        category: 'Choice & Boolean',
        description: 'Multiple checkboxes backed by options or a data source',
        primitives: ['object'],
        supportsRequired: false,
        hasOptions: true,
        properties: [
            { key: 'datasource', label: 'Data Source', type: 'datasource', target: 'properties', defaultValue: '', helperText: 'Leave blank to generate a static options data source' },
            { key: 'selectAll', label: 'Show Select All', type: 'boolean', target: 'properties', defaultValue: false },
            {
                key: 'listDirection',
                label: 'List Direction',
                type: 'select',
                target: 'properties',
                defaultValue: 'horizontal',
                choices: [
                    { value: 'horizontal', label: 'Horizontal' },
                    { value: 'vertical', label: 'Vertical' }
                ]
            },
            readonlyProp
        ],
        constraints: [{ key: 'minSize', label: 'Minimum Selected', type: 'int', target: 'constraints', defaultValue: '' }]
    },
    {
        id: 'dropdown',
        label: 'Dropdown',
        category: 'Choice & Boolean',
        description: 'Single-selection dropdown list',
        primitives: ['string', 'int', 'float'],
        supportsRequired: true,
        hasOptions: true,
        properties: [
            { key: 'datasource', label: 'Data Source', type: 'datasource', target: 'properties', defaultValue: '', helperText: 'Leave blank to generate a static options data source' },
            { key: 'emptyvalue', label: 'Allow Empty Value', type: 'boolean', target: 'properties', defaultValue: true },
            readonlyProp
        ],
        constraints: []
    },
    {
        id: 'locale-selector',
        label: 'Locale Selector',
        category: 'Choice & Boolean',
        description: 'Project locale picker',
        primitives: ['string'],
        supportsRequired: true,
        properties: [readonlyProp],
        constraints: []
    },
    {
        id: 'numeric-input',
        label: 'Numeric Input',
        category: 'Numbers & Dates',
        description: 'Integer or decimal number input',
        primitives: ['int', 'long', 'float', 'double'],
        supportsRequired: true,
        properties: [
            { key: 'minValue', label: 'Minimum Value', type: 'int', target: 'properties', defaultValue: '' },
            { key: 'maxValue', label: 'Maximum Value', type: 'int', target: 'properties', defaultValue: '' },
            readonlyProp,
            { key: 'tokenize', label: 'Tokenize for Indexing', type: 'boolean', target: 'properties', defaultValue: false }
        ],
        constraints: [patternConstraint]
    },
    {
        id: 'date-time',
        label: 'Date / Time',
        category: 'Numbers & Dates',
        description: 'Date and optional time picker',
        primitives: ['date'],
        supportsRequired: true,
        properties: dateTimeCommonProps,
        constraints: []
    },
    {
        id: 'time',
        label: 'Time',
        category: 'Numbers & Dates',
        description: 'Time-of-day picker',
        primitives: ['time'],
        supportsRequired: true,
        properties: [
            { key: 'showClear', label: 'Show Clear', type: 'boolean', target: 'properties', defaultValue: false },
            { key: 'showNowLink', label: 'Show Now Link', type: 'boolean', target: 'properties', defaultValue: false },
            { key: 'populate', label: 'Populated', type: 'boolean', target: 'properties', defaultValue: true },
            { key: 'populateDateExp', label: 'Populate Expression', type: 'string', target: 'properties', defaultValue: 'now' },
            { key: 'useCustomTimezone', label: 'Use Custom Timezone', type: 'boolean', target: 'properties', defaultValue: false },
            readonlyProp,
            { key: 'readonlyEdit', label: 'Read Only on Edit', type: 'boolean', target: 'properties', defaultValue: false }
        ],
        constraints: []
    },
    {
        id: 'expired-date',
        label: 'Expired Date',
        category: 'Numbers & Dates',
        description: 'Content expiration date/time control',
        primitives: ['date'],
        supportsRequired: true,
        properties: dateTimeCommonProps,
        constraints: []
    },
    {
        id: 'image-picker',
        label: 'Image',
        category: 'Media & Files',
        description: 'Image uploader and repository picker',
        primitives: ['string'],
        supportsRequired: true,
        properties: [
            { key: 'width', label: 'Width (px)', type: 'range', target: 'properties', defaultValue: '{ "exact":"", "min":"", "max":"" }' },
            { key: 'height', label: 'Height (px)', type: 'range', target: 'properties', defaultValue: '{ "exact":"", "min":"", "max":"" }' },
            { key: 'thumbnailWidth', label: 'Thumbnail Width', type: 'int', target: 'properties', defaultValue: '' },
            { key: 'thumbnailHeight', label: 'Thumbnail Height', type: 'int', target: 'properties', defaultValue: '' },
            { key: 'imageManager', label: 'Image Data Source', type: 'datasource', target: 'properties', defaultValue: '', helperText: 'Leave blank for default image data sources' },
            readonlyProp
        ],
        constraints: []
    },
    {
        id: 'video-picker',
        label: 'Video',
        category: 'Media & Files',
        description: 'Video uploader and repository picker',
        primitives: ['string'],
        supportsRequired: true,
        properties: [
            { key: 'videoManager', label: 'Video Data Source', type: 'datasource', target: 'properties', defaultValue: '', helperText: 'Leave blank for default video data sources' },
            readonlyProp
        ],
        constraints: []
    },
    {
        id: 'transcoded-video-picker',
        label: 'Transcoded Video',
        category: 'Media & Files',
        description: 'Transcoded video asset picker',
        primitives: ['string'],
        supportsRequired: true,
        properties: [
            { key: 'videoManager', label: 'Transcoded Video Data Source', type: 'datasource', target: 'properties', defaultValue: '' },
            readonlyProp
        ],
        constraints: []
    },
    {
        id: 'aws-file-upload',
        label: 'AWS File Upload',
        category: 'Media & Files',
        description: 'Upload files directly to an AWS S3 profile',
        primitives: ['string'],
        supportsRequired: true,
        properties: [{ key: 'profile_id', label: 'Profile ID', type: 'string', target: 'properties', defaultValue: 's3-default' }],
        constraints: []
    },
    {
        id: 'node-selector',
        label: 'Item Selector',
        category: 'Relations & Structure',
        description: 'References to shared or embedded content items',
        primitives: ['object'],
        supportsRequired: false,
        hasNodeSelectorConfig: true,
        properties: [
            { key: 'minSize', label: 'Minimum Size', type: 'int', target: 'properties', defaultValue: '' },
            { key: 'maxSize', label: 'Maximum Size', type: 'int', target: 'properties', defaultValue: '' },
            { key: 'itemManager', label: 'Item Manager Data Source', type: 'datasource', target: 'properties', defaultValue: '', helperText: 'Leave blank to auto-generate a data source from allowed types' },
            readonlyProp,
            { key: 'disableFlattening', label: 'Disable Flattening for Search', type: 'boolean', target: 'properties', defaultValue: false },
            { key: 'useSingleValueFilename', label: 'Use Single Value Filename (compat)', type: 'boolean', target: 'properties', defaultValue: false },
            { key: 'useMVS', label: 'Use Multi-Valued Suffix (compat)', type: 'boolean', target: 'properties', defaultValue: false }
        ],
        constraints: [{ key: 'allowDuplicates', label: 'Allow Duplicates', type: 'boolean', target: 'constraints', defaultValue: false }]
    },
    {
        id: 'repeat',
        label: 'Repeating Group',
        category: 'Relations & Structure',
        description: 'Repeatable array of nested fields and fragments',
        primitives: ['object'],
        supportsRequired: false,
        hasRepeatMembers: true,
        properties: [
            { key: 'minOccurs', label: 'Minimum Occurrences', type: 'int', target: 'properties', defaultValue: 0 },
            { key: 'maxOccurs', label: 'Maximum Occurrences', type: 'string', target: 'properties', defaultValue: '*', helperText: 'Number or * for unlimited' }
        ],
        constraints: []
    },
    {
        id: 'file-name',
        label: 'File Name',
        category: 'System & Page',
        description: 'Content item filename / URL segment',
        primitives: ['string'],
        supportsRequired: false,
        properties: [
            { key: 'maxlength', label: 'Max Length', type: 'int', target: 'properties', defaultValue: 50 },
            readonlyProp,
            { key: 'allowEditWithoutWarning', label: 'Allow Edit Without Warning', type: 'boolean', target: 'properties', defaultValue: false }
        ],
        constraints: []
    },
    {
        id: 'auto-filename',
        label: 'Auto Filename',
        category: 'System & Page',
        description: 'Automatically generated UUID filename',
        primitives: ['string'],
        supportsRequired: false,
        properties: [],
        constraints: []
    },
    {
        id: 'internal-name',
        label: 'Internal Name',
        category: 'System & Page',
        description: 'Display title shown in Studio trees and dashboards',
        primitives: ['string'],
        supportsRequired: true,
        properties: [
            { key: 'maxlength', label: 'Max Length', type: 'int', target: 'properties', defaultValue: 50 },
            readonlyProp,
            { key: 'tokenize', label: 'Tokenize for Indexing', type: 'boolean', target: 'properties', defaultValue: false },
            { key: 'escapeContent', label: 'Escape Content', type: 'boolean', target: 'properties', defaultValue: false }
        ],
        constraints: [patternConstraint]
    },
    {
        id: 'page-nav-order',
        label: 'Page Order',
        category: 'System & Page',
        description: 'Place page in navigation and set sort order',
        primitives: ['float'],
        supportsRequired: true,
        properties: [readonlyProp],
        constraints: []
    },
    {
        id: 'disabled',
        label: 'Disabled',
        category: 'System & Page',
        description: 'Disable content item in delivery',
        primitives: ['boolean'],
        supportsRequired: false,
        properties: [readonlyProp],
        constraints: []
    },
    {
        id: 'forcehttps',
        label: 'Force HTTPS',
        category: 'System & Page',
        description: 'Require HTTPS when serving this page',
        primitives: ['boolean'],
        supportsRequired: false,
        properties: [readonlyProp],
        constraints: []
    }
];
var CONTROL_BY_ID = Object.fromEntries(STUDIO_CONTROLS.map(function (c) { return [c.id, c]; }));
function getControlSpec(controlId) {
    var _a;
    return ((_a = CONTROL_BY_ID[controlId]) !== null && _a !== void 0 ? _a : {
        id: controlId,
        label: controlId,
        category: 'Text & Content',
        description: '',
        primitives: ['string'],
        supportsRequired: true,
        properties: [readonlyProp],
        constraints: []
    });
}
function defaultPrimitiveForControl(controlId) {
    var _a;
    return (_a = getControlSpec(controlId).primitives[0]) !== null && _a !== void 0 ? _a : 'string';
}
function primitiveLabel(primitiveId) {
    var _a, _b;
    return (_b = (_a = PRIMITIVE_LABELS[primitiveId]) === null || _a === void 0 ? void 0 : _a.label) !== null && _b !== void 0 ? _b : primitiveId;
}

/** Types that use a field, directly or through fragments and repeat groups (via lists the fragment/repeat labels). */
function fieldUsage(model, fieldId) {
    var _a, _b, _c;
    var fields = new Map(((_a = model.fields) !== null && _a !== void 0 ? _a : []).map(function (f) { return [f.id, f]; }));
    var fragments = new Map(((_b = model.fragments) !== null && _b !== void 0 ? _b : []).map(function (f) { return [f.id, f]; }));
    var found = new Map();
    var walk = function (members, typeId, typeLabel, via, stack) {
        (members !== null && members !== void 0 ? members : []).forEach(function (m) {
            if (m.kind === 'fragment') {
                var fr = fragments.get(m.ref);
                if (!fr || stack.has('fr:' + fr.id))
                    return;
                var next = new Set(stack);
                next.add('fr:' + fr.id);
                walk(fr.members, typeId, typeLabel, via.concat('via ' + (fr.label || fr.id)), next);
            }
            else {
                if (m.ref === fieldId) {
                    var key = typeId + '|' + via.join('>');
                    if (!found.has(key))
                        found.set(key, { typeId: typeId, label: typeLabel, via: via });
                }
                var f = fields.get(m.ref);
                if (f && f.control === 'repeat' && !stack.has('rp:' + f.id)) {
                    var next = new Set(stack);
                    next.add('rp:' + f.id);
                    walk(f.members, typeId, typeLabel, via.concat('via ' + (f.label || f.id)), next);
                }
            }
        });
    };
    ((_c = model.types) !== null && _c !== void 0 ? _c : []).forEach(function (t) {
        var _a;
        ((_a = t.sections) !== null && _a !== void 0 ? _a : []).forEach(function (sec) { return walk(sec.members, t.id, t.label || t.id, [], new Set()); });
    });
    var list = Array.from(found.values());
    // one entry per type; prefer the direct use, otherwise keep the via labels
    var byType = new Map();
    list.forEach(function (u) {
        var prev = byType.get(u.typeId);
        if (!prev || (prev.via.length > 0 && u.via.length === 0))
            byType.set(u.typeId, u);
        else if (prev.via.length > 0 && u.via.length > 0 && !prev.via.includes(u.via.join(' '))) {
            byType.set(u.typeId, __assign(__assign({}, prev), { via: prev.via.concat(u.via.filter(function (v) { return !prev.via.includes(v); })) }));
        }
    });
    return Array.from(byType.values()).sort(function (a, b) { return a.label.localeCompare(b.label); });
}
function postfixOf(f) {
    var xml = f.xmlId || xmlIdOf(f);
    return xml.startsWith(f.id) ? xml.slice(f.id.length) : '';
}
function UsedInList(props) {
    if (props.usage.length === 0) {
        return (jsx(Typography, { variant: "caption", color: "text.secondary", children: "Not used" }));
    }
    return (jsx(Box, { sx: { display: 'flex', flexWrap: 'wrap', gap: '4px 10px', maxWidth: 520 }, children: props.usage.map(function (u) { return (jsx(Tooltip, { title: u.typeId, children: jsxs(Box, { component: "span", sx: { display: 'inline-flex', alignItems: 'baseline', gap: '4px', whiteSpace: 'nowrap' }, children: [jsx(Link, { component: "button", type: "button", variant: "body2", underline: "hover", onClick: function (e) {
                            var _a;
                            e.stopPropagation();
                            (_a = props.onOpenType) === null || _a === void 0 ? void 0 : _a.call(props, u.typeId);
                        }, children: u.label }), u.via.length > 0 && (jsx(Typography, { component: "span", variant: "caption", color: "text.secondary", children: u.via.join(', ') }))] }) }, u.typeId)); }) }));
}
function FieldEditorDialog(props) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j;
    var siteId = props.siteId, model = props.model, isNew = props.isNew, canEdit = props.canEdit;
    var _k = React.useState((_a = props.field) !== null && _a !== void 0 ? _a : emptyField()), draft = _k[0], setDraft = _k[1];
    var _l = React.useState(null), impact = _l[0], setImpact = _l[1];
    var _m = React.useState(null), error = _m[0], setError = _m[1];
    var _o = React.useState(false), busy = _o[0], setBusy = _o[1];
    React.useEffect(function () {
        setDraft(props.field ? JSON.parse(JSON.stringify(props.field)) : emptyField());
        setImpact(null);
        setError(null);
    }, [props.field, props.isNew]);
    var spec = getControlSpec(draft.control);
    var set = function (patch) {
        setDraft(function (d) { return (__assign(__assign({}, d), patch)); });
        setImpact(null);
    };
    var handleControlChange = function (nextControl) {
        var nextSpec = getControlSpec(nextControl);
        var descriptors = getPropertyDescriptors(nextControl);
        var nextPrimitive = nextSpec.primitives.includes(draft.primitive)
            ? draft.primitive
            : defaultPrimitiveForControl(nextControl);
        var nextProps = {};
        for (var _i = 0, _a = descriptors.properties; _i < _a.length; _i++) {
            var prop = _a[_i];
            if (prop.defaultValue !== undefined && prop.defaultValue !== '') {
                nextProps[prop.key] = prop.defaultValue;
            }
        }
        var nextConstraints = {};
        for (var _b = 0, _c = descriptors.constraints; _b < _c.length; _b++) {
            var con = _c[_b];
            if (con.defaultValue !== undefined && con.defaultValue !== '') {
                nextConstraints[con.key] = con.defaultValue;
            }
        }
        set({
            control: nextControl,
            primitive: nextPrimitive,
            properties: nextProps,
            constraints: nextConstraints,
            required: nextSpec.supportsRequired ? draft.required : false
        });
    };
    var submit = function (confirm) {
        setBusy(true);
        setError(null);
        apiPost(siteId, { action: 'save', kind: 'field', item: draft, confirm: confirm }).subscribe({
            next: function (r) {
                setBusy(false);
                if (r.saved) {
                    props.onSaved(draft, r);
                }
                else {
                    setImpact(r);
                }
            },
            error: function (e) {
                setBusy(false);
                var body = errorBody(e);
                if (body && body.impact)
                    setImpact(body);
                setError(errorMessage(e));
            }
        });
    };
    var knownTypeIds = ((_b = model.types) !== null && _b !== void 0 ? _b : []).map(function (t) { return t.id; });
    return (jsxs(Dialog, { open: true, onClose: props.onClose, maxWidth: "md", fullWidth: true, children: [jsx(DialogTitle, { sx: { pb: '8px' }, children: jsxs(Box, { sx: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }, children: [jsx(Typography, { variant: "h6", component: "span", children: isNew ? 'New Field' : 'Edit Field: ' + (draft.label || draft.id) }), jsx(Chip, { size: "small", color: "primary", variant: "outlined", label: spec.label })] }) }), jsxs(DialogContent, { dividers: true, children: [!isNew && props.field && (jsxs(Box, { sx: { mb: '12px', display: 'flex', flexDirection: 'column', gap: '4px' }, "data-testid": "field-used-in", children: [jsx(Typography, { variant: "subtitle2", children: "Used in" }), jsx(UsedInList, { usage: fieldUsage(model, props.field.id), onOpenType: props.onOpenType
                                    ? function (id) {
                                        var _a;
                                        props.onClose();
                                        (_a = props.onOpenType) === null || _a === void 0 ? void 0 : _a.call(props, id);
                                    }
                                    : undefined })] })), jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', gap: '16px', pt: '4px' }, children: [error && jsx(Alert, { severity: "error", children: error }), jsxs(Paper, { variant: "outlined", sx: { p: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }, children: [jsx(Typography, { variant: "subtitle2", color: "text.secondary", children: "Control & Identity" }), jsxs(Box, { sx: { display: 'flex', gap: '12px', flexWrap: 'wrap' }, children: [jsx(TextField, { select: true, size: "small", label: "Control", value: draft.control, disabled: !canEdit, onChange: function (e) { return handleControlChange(e.target.value); }, helperText: spec.description, sx: { flex: '1 1 280px' }, children: CONTROL_CATEGORIES.flatMap(function (cat) { return __spreadArray([
                                                    jsx(ListSubheader, { children: cat }, 'cat-' + cat)
                                                ], STUDIO_CONTROLS.filter(function (c) { return c.category === cat; }).map(function (c) { return (jsx(MenuItem, { value: c.id, children: c.label }, c.id)); }), true); }) }), spec.primitives.length > 1 && (jsx(TextField, { select: true, size: "small", label: "Data Type", value: draft.primitive, disabled: !canEdit || !isNew, onChange: function (e) {
                                                    var _a;
                                                    var nextPrim = e.target.value;
                                                    if (draft.control === 'input') {
                                                        set({
                                                            primitive: nextPrim,
                                                            properties: __assign(__assign({}, ((_a = draft.properties) !== null && _a !== void 0 ? _a : {})), { tokenize: nextPrim === 'text' })
                                                        });
                                                    }
                                                    else {
                                                        set({ primitive: nextPrim });
                                                    }
                                                }, helperText: (_c = PRIMITIVE_LABELS[draft.primitive]) === null || _c === void 0 ? void 0 : _c.hint, sx: { flex: '1 1 220px' }, children: spec.primitives.map(function (pid) { return (jsx(MenuItem, { value: pid, children: primitiveLabel(pid) }, pid)); }) }))] }), jsxs(Box, { sx: { display: 'flex', gap: '12px', flexWrap: 'wrap' }, children: [jsx(TextField, { size: "small", label: "Field ID", placeholder: "e.g. title", value: draft.id, disabled: !isNew || !canEdit, onChange: function (e) { return set({ id: e.target.value }); }, helperText: isNew ? 'Plain identifier (letters, digits, hyphens, underscores)' : 'Field IDs cannot be renamed', sx: { flex: '1 1 240px' } }), jsx(TextField, { size: "small", label: "Label", placeholder: "e.g. Title", value: draft.label, disabled: !canEdit, onChange: function (e) { return set({ label: e.target.value }); }, sx: { flex: '1 1 260px' } })] }), jsxs(Box, { sx: { display: 'flex', gap: '12px', flexWrap: 'wrap' }, children: [jsx(TextField, { size: "small", label: "Description", value: draft.description, disabled: !canEdit, onChange: function (e) { return set({ description: e.target.value }); }, sx: { flex: '1 1 240px' } }), jsx(TextField, { size: "small", label: "Default Value", value: draft.defaultValue, disabled: !canEdit, onChange: function (e) { return set({ defaultValue: e.target.value }); }, sx: { flex: '1 1 200px' } })] }), jsx(TextField, { size: "small", label: "Help Text", value: draft.help, disabled: !canEdit, multiline: true, minRows: 2, onChange: function (e) { return set({ help: e.target.value }); } })] }), spec.hasOptions && (jsxs(Paper, { variant: "outlined", sx: { p: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }, children: [jsxs(Box, { sx: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' }, children: [jsx(Typography, { variant: "subtitle2", color: "text.secondary", children: "Static Options" }), canEdit && (jsx(Button, { size: "small", onClick: function () { var _a; return set({ options: __spreadArray(__spreadArray([], ((_a = draft.options) !== null && _a !== void 0 ? _a : []), true), [{ key: '', value: '' }], false) }); }, children: "Add option" }))] }), ((_d = draft.options) !== null && _d !== void 0 ? _d : []).length === 0 && (jsx(Typography, { variant: "body2", color: "text.secondary", children: "No static options yet. Add key/label pairs or specify an existing Data Source below." })), ((_e = draft.options) !== null && _e !== void 0 ? _e : []).map(function (opt, idx) { return (jsxs(Box, { sx: { display: 'flex', gap: '8px', alignItems: 'center' }, children: [jsx(TextField, { size: "small", label: "Value", value: opt.key, disabled: !canEdit, onChange: function (e) {
                                                    var _a;
                                                    var next = __spreadArray([], ((_a = draft.options) !== null && _a !== void 0 ? _a : []), true);
                                                    next[idx] = __assign(__assign({}, opt), { key: e.target.value });
                                                    set({ options: next });
                                                }, sx: { flex: 1 } }), jsx(TextField, { size: "small", label: "Label", value: opt.value, disabled: !canEdit, onChange: function (e) {
                                                    var _a;
                                                    var next = __spreadArray([], ((_a = draft.options) !== null && _a !== void 0 ? _a : []), true);
                                                    next[idx] = __assign(__assign({}, opt), { value: e.target.value });
                                                    set({ options: next });
                                                }, sx: { flex: 1 } }), canEdit && (jsx(IconButton, { size: "small", "aria-label": "Remove option", onClick: function () { var _a; return set({ options: ((_a = draft.options) !== null && _a !== void 0 ? _a : []).filter(function (_, i) { return i !== idx; }) }); }, children: jsx(Icon, { children: jsx(DeleteOutlineRoundedIcon, { fontSize: "small" }) }) }))] }, idx)); })] })), spec.hasNodeSelectorConfig && (jsxs(Paper, { variant: "outlined", sx: { p: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }, children: [jsx(Typography, { variant: "subtitle2", color: "text.secondary", children: "Allowed Content Types & Storage" }), jsx(TextField, { size: "small", label: "Allowed Content Types (comma-separated)", value: ((_f = draft.allowedTypes) !== null && _f !== void 0 ? _f : []).join(', '), disabled: !canEdit, onChange: function (e) {
                                            return set({
                                                allowedTypes: e.target.value
                                                    .split(',')
                                                    .map(function (s) { return s.trim(); })
                                                    .filter(Boolean)
                                            });
                                        }, helperText: "e.g. /component/card, /page/article" }), knownTypeIds.length > 0 && canEdit && (jsx(Box, { sx: { display: 'flex', gap: '6px', flexWrap: 'wrap' }, children: knownTypeIds.map(function (tid) {
                                            var _a;
                                            var active = ((_a = draft.allowedTypes) !== null && _a !== void 0 ? _a : []).includes(tid);
                                            return (jsx(Chip, { size: "small", label: tid, color: active ? 'primary' : 'default', variant: active ? 'filled' : 'outlined', onClick: function () {
                                                    var _a;
                                                    var cur = (_a = draft.allowedTypes) !== null && _a !== void 0 ? _a : [];
                                                    set({ allowedTypes: active ? cur.filter(function (x) { return x !== tid; }) : __spreadArray(__spreadArray([], cur, true), [tid], false) });
                                                } }, tid));
                                        }) })), jsxs(Box, { sx: { display: 'flex', gap: '12px', flexWrap: 'wrap' }, children: [jsxs(TextField, { select: true, size: "small", label: "Item Storage Mode", value: draft.itemMode || 'shared', disabled: !canEdit, onChange: function (e) { return set({ itemMode: e.target.value }); }, sx: { width: 220 }, children: [jsx(MenuItem, { value: "shared", children: "Shared components / pages" }), jsx(MenuItem, { value: "embedded", children: "Embedded items" })] }), draft.itemMode !== 'embedded' && (jsx(TextField, { size: "small", label: "Repository Path", value: draft.repoPath, disabled: !canEdit, onChange: function (e) { return set({ repoPath: e.target.value }); }, placeholder: "/site/components", sx: { flex: 1, minWidth: 220 } }))] })] })), spec.hasRepeatMembers && (jsxs(Paper, { variant: "outlined", sx: { p: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }, children: [jsx(Typography, { variant: "subtitle2", color: "text.secondary", children: 'Repeat Group Members' }), jsx(MemberListEditor, { members: (_g = draft.members) !== null && _g !== void 0 ? _g : [], fields: ((_h = model.fields) !== null && _h !== void 0 ? _h : []).filter(function (f) { return f.id !== draft.id; }), fragments: (_j = model.fragments) !== null && _j !== void 0 ? _j : [], onChange: function (members) { return set({ members: members }); }, disabled: !canEdit })] })), jsxs(Box, { sx: { display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'flex-start' }, children: [jsxs(Paper, { variant: "outlined", sx: { p: '16px', flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: '12px' }, children: [jsx(Typography, { variant: "subtitle2", color: "text.secondary", children: "Properties" }), jsx(Divider, {}), jsx(PropertiesPanel, { control: draft.control, value: draft.properties, disabled: !canEdit, onChange: function (properties, key, value) {
                                                    if (draft.control === 'input' && key === 'tokenize' && value !== undefined) {
                                                        set({ properties: properties, primitive: value ? 'text' : 'string' });
                                                    }
                                                    else {
                                                        set({ properties: properties });
                                                    }
                                                } }, draft.control)] }), jsxs(Paper, { variant: "outlined", sx: { p: '16px', flex: '1 1 240px', display: 'flex', flexDirection: 'column', gap: '12px' }, children: [jsx(Typography, { variant: "subtitle2", color: "text.secondary", children: "Constraints" }), jsx(Divider, {}), spec.supportsRequired && (jsx(FormControlLabel, { sx: { m: 0, justifyContent: 'space-between', width: '100%' }, labelPlacement: "start", control: jsx(Switch, { size: "small", checked: !!draft.required, disabled: !canEdit, onChange: function (e) { return set({ required: e.target.checked }); } }), label: jsx(Typography, { variant: "body2", children: "Required" }) })), jsx(PropertiesPanel, { control: draft.control, kind: "constraints", value: draft.constraints, disabled: !canEdit, onChange: function (constraints) { return set({ constraints: constraints }); } }, draft.control)] })] }), impact && jsx(ImpactSummary, { result: impact })] })] }), jsxs(DialogActions, { children: [jsx(Button, { onClick: props.onClose, children: "Cancel" }), canEdit && !impact && (jsx(Button, { variant: "contained", disabled: busy, onClick: function () { return submit(isNew); }, children: isNew ? 'Save Field' : 'Preview Impact' })), canEdit && impact && (jsx(Button, { variant: "contained", color: impact.newErrors && impact.newErrors.length ? 'error' : 'primary', disabled: busy || !!(impact.newErrors && impact.newErrors.length), onClick: function () { return submit(true); }, children: "Save & Regenerate Affected Types" }))] })] }));
}
var SHOW_WHERE_USED_KEY = 'cm-fields-where-used';
function readBoolPref(key, fallback) {
    try {
        var v = window.localStorage.getItem(key);
        return v === null ? fallback : v === 'true';
    }
    catch (_a) {
        return fallback;
    }
}
function writeBoolPref(key, val) {
    try {
        window.localStorage.setItem(key, String(val));
    }
    catch (_a) {
        /* ignore */
    }
}
function fieldItemPath(f) {
    if (f.path)
        return f.path;
    var slug = f.id.toLowerCase().replace(/[^a-z0-9_-]/g, '-');
    return '/site/content-model/fields/' + slug + '.xml';
}
function openStudioFieldForm(siteId, field, onSaveSuccess) {
    var _a, _b, _c, _d;
    var w = window;
    var getStore = (_a = w.craftercms) === null || _a === void 0 ? void 0 : _a.getStore;
    var showContentFormAction = (_d = (_c = (_b = w.craftercms) === null || _b === void 0 ? void 0 : _b.utils) === null || _c === void 0 ? void 0 : _c.system) === null || _d === void 0 ? void 0 : _d.showContentFormAction;
    if (typeof getStore !== 'function' || typeof showContentFormAction !== 'function') {
        return false;
    }
    var path = fieldItemPath(field);
    var store = getStore();
    store.dispatch(showContentFormAction({
        site: siteId,
        path: path,
        authoringBase: '/studio',
        onSaveSuccess: function () { return onSaveSuccess(path); }
    }));
    return true;
}
function FieldsView(props) {
    var _a, _b;
    var siteId = props.siteId, model = props.model, canEdit = props.canEdit;
    var _c = React.useState(''), q = _c[0], setQ = _c[1];
    var _d = React.useState(null), editing = _d[0], setEditing = _d[1];
    var _e = React.useState(function () { return readBoolPref(SHOW_WHERE_USED_KEY, false); }), showWhereUsed = _e[0], setShowWhereUsed = _e[1];
    var _f = React.useState(null), typeUsageMap = _f[0], setTypeUsageMap = _f[1];
    var _g = React.useState(false), loadingUsage = _g[0], setLoadingUsage = _g[1];
    var lastSignal = React.useRef((_a = props.createSignal) !== null && _a !== void 0 ? _a : 0);
    React.useEffect(function () {
        var _a, _b;
        if (((_a = props.createSignal) !== null && _a !== void 0 ? _a : 0) !== lastSignal.current) {
            lastSignal.current = (_b = props.createSignal) !== null && _b !== void 0 ? _b : 0;
            setEditing({ field: null, isNew: true });
        }
    }, [props.createSignal]);
    React.useEffect(function () {
        setTypeUsageMap(null);
    }, [model]);
    // Lazily fetch "Used in" types only when the "Where used" switch is ON
    React.useEffect(function () {
        if (!showWhereUsed || typeUsageMap !== null)
            return;
        setLoadingUsage(true);
        var sub = apiGet(siteId, { action: 'field-usage' }).subscribe({
            next: function (r) {
                var _a;
                setTypeUsageMap((_a = r.usage) !== null && _a !== void 0 ? _a : {});
                setLoadingUsage(false);
            },
            error: function (e) {
                setLoadingUsage(false);
                props.notify(errorMessage(e), 'error');
            }
        });
        return function () { return sub.unsubscribe(); };
    }, [showWhereUsed, typeUsageMap, siteId]);
    var toggleWhereUsed = function (on) {
        setShowWhereUsed(on);
        writeBoolPref(SHOW_WHERE_USED_KEY, on);
    };
    var fields = ((_b = model.fields) !== null && _b !== void 0 ? _b : []).filter(function (f) {
        var s = q.trim().toLowerCase();
        var ctrlLabel = getControlSpec(f.control).label;
        return !s || [f.id, f.label, f.primitive, primitiveLabel(f.primitive), f.control, ctrlLabel].some(function (v) { return (v !== null && v !== void 0 ? v : '').toLowerCase().includes(s); });
    });
    var handleFieldSavedInStudio = function (f, path) {
        apiPost(siteId, { action: 'regenerate-field', fieldId: f.id, path: path }).subscribe({
            next: function (r) {
                var _a;
                var regen = ((_a = r.regenerated) !== null && _a !== void 0 ? _a : []).filter(function (x) { return x.written; }).map(function (x) { return x.typeId; });
                props.notify('Saved field ' + f.id + (regen.length ? '. Regenerated ' + regen.join(', ') : ''), 'success');
                props.reload();
            },
            error: function (e) {
                props.notify('Saved field ' + f.id + ', but regeneration failed: ' + errorMessage(e), 'error');
                props.reload();
            }
        });
    };
    var openFieldForEdit = function (f) {
        var opened = openStudioFieldForm(siteId, f, function (path) { return handleFieldSavedInStudio(f, path); });
        if (!opened) {
            setEditing({ field: f, isNew: false });
        }
    };
    var remove = function (f) {
        if (!window.confirm('Delete field ' + f.id + ' from the library? This only affects this project.'))
            return;
        apiPost(siteId, { action: 'delete', kind: 'field', id: f.id }).subscribe({
            next: function () {
                props.notify('Deleted field ' + f.id, 'success');
                props.reload();
            },
            error: function (e) { return props.notify(errorMessage(e), 'error'); }
        });
    };
    var colSpan = 8 + (showWhereUsed ? 1 : 0);
    return (jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', gap: '12px' }, children: [jsxs(Box, { sx: { display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }, children: [jsx(TextField, { size: "small", label: "Search fields", value: q, onChange: function (e) { return setQ(e.target.value); }, sx: { width: 300 } }), jsx(FormControlLabel, { control: jsx(Switch, { size: "small", checked: showWhereUsed, onChange: function (e) { return toggleWhereUsed(e.target.checked); }, inputProps: { 'aria-label': 'Where used' }, "data-testid": "fields-where-used" }), label: jsx(Typography, { variant: "body2", children: "Where used" }) }), jsx(Box, { sx: { flexGrow: 1 } }), canEdit && (jsx(Button, { variant: "contained", onClick: function () { return setEditing({ field: null, isNew: true }); }, children: "New field" }))] }), jsxs(Table, { size: "small", children: [jsx(TableHead, { children: jsxs(TableRow, { children: [jsx(TableCell, { children: "Field ID" }), jsx(TableCell, { children: "Label" }), jsx(TableCell, { children: "Control" }), jsx(TableCell, { children: "Data Type" }), jsx(TableCell, { children: "Postfix" }), showWhereUsed && jsx(TableCell, { children: "Used in" }), jsx(TableCell, { children: "Required" }), jsx(TableCell, { children: "Version" }), jsx(TableCell, { align: "right", children: "Actions" })] }) }), jsxs(TableBody, { children: [fields.map(function (f) {
                                var _a;
                                return (jsxs(TableRow, { hover: true, sx: { cursor: 'pointer' }, onClick: function () { return openFieldForEdit(f); }, children: [jsx(TableCell, { children: jsx("code", { children: f.id }) }), jsx(TableCell, { children: f.label }), jsx(TableCell, { children: getControlSpec(f.control).label }), jsx(TableCell, { children: primitiveLabel(f.primitive) }), jsx(TableCell, { children: postfixOf(f) ? (jsx(Chip, { size: "small", variant: "outlined", label: jsx("code", { children: postfixOf(f) }), sx: { fontFamily: 'monospace' } })) : (jsx(Typography, { variant: "caption", color: "text.secondary", children: "none" })) }), showWhereUsed && (jsx(TableCell, { children: loadingUsage && typeUsageMap === null ? (jsx(Typography, { variant: "caption", color: "text.secondary", children: "Loading\u2026" })) : (jsx(UsedInList, { usage: (_a = typeUsageMap === null || typeUsageMap === void 0 ? void 0 : typeUsageMap[f.id]) !== null && _a !== void 0 ? _a : [], onOpenType: props.onOpenType })) })), jsx(TableCell, { children: f.required ? 'Yes' : '' }), jsx(TableCell, { children: f.version }), jsx(TableCell, { align: "right", onClick: function (e) { return e.stopPropagation(); }, children: canEdit && (jsx(IconButton, { size: "small", "aria-label": 'Delete ' + f.id, onClick: function () { return remove(f); }, children: jsx(Icon, { children: jsx(DeleteOutlineRoundedIcon, { fontSize: "small" }) }) })) })] }, f.id));
                            }), fields.length === 0 && (jsx(TableRow, { children: jsx(TableCell, { colSpan: colSpan, children: jsx(Typography, { variant: "body2", color: "text.secondary", children: "No fields yet. Create the first field in the library." }) }) }))] })] }), editing && (jsx(FieldEditorDialog, { siteId: siteId, model: model, field: editing.field, isNew: editing.isNew, onOpenType: props.onOpenType, canEdit: canEdit, onClose: function () { return setEditing(null); }, onSaved: function (f, r) {
                    var _a, _b;
                    var wasNew = editing.isNew;
                    setEditing(null);
                    var regen = ((_a = r.regenerated) !== null && _a !== void 0 ? _a : []).filter(function (x) { return x.written; }).map(function (x) { return x.typeId; });
                    props.notify('Saved field ' + f.id + (regen.length ? '. Regenerated ' + regen.join(', ') : ''), 'success');
                    props.reload();
                    (_b = props.onCreated) === null || _b === void 0 ? void 0 : _b.call(props, f);
                    if (wasNew) {
                        openStudioFieldForm(siteId, f, function (path) { return handleFieldSavedInStudio(f, path); });
                    }
                } }))] }));
}

function projectStatusChip(p) {
    var _a, _b, _c, _d;
    if (p.kind === 'managed') {
        if (p.state === 'up-to-date') {
            return jsx(Chip, { size: "small", color: "success", label: "Managed \u00B7 v".concat((_a = p.recordedVersion) !== null && _a !== void 0 ? _a : '?', " \u00B7 Up to date") });
        }
        if (p.state === 'outdated') {
            return jsx(Chip, { size: "small", color: "warning", label: "Managed \u00B7 v".concat((_b = p.recordedVersion) !== null && _b !== void 0 ? _b : '?', " \u2192 v").concat((_c = p.modelVersion) !== null && _c !== void 0 ? _c : '?', " \u00B7 Outdated") });
        }
        if (p.state === 'drifted') {
            return jsx(Chip, { size: "small", color: "error", label: "Managed \u00B7 v".concat((_d = p.recordedVersion) !== null && _d !== void 0 ? _d : '?', " \u00B7 Drifted (hand-edited)") });
        }
        return jsx(Chip, { size: "small", color: "error", label: "Managed \u00B7 Missing in target" });
    }
    if (p.kind === 'source') {
        return (jsx(Chip, { size: "small", variant: "outlined", label: p.matchesGenerated ? 'Source · Matches generated' : 'Source' }));
    }
    if (p.kind === 'unmanaged') {
        return p.matchesGenerated ? (jsx(Chip, { size: "small", color: "info", variant: "outlined", label: "Unmanaged \u00B7 Matches generated" })) : (jsx(Chip, { size: "small", color: "warning", variant: "outlined", label: "Unmanaged \u00B7 Differs from generated" }));
    }
    return jsx(Chip, { size: "small", variant: "outlined", label: "Doesn't have it", sx: { opacity: 0.6 } });
}
function PublishView(props) {
    var _a, _b;
    var siteId = props.siteId, model = props.model, canEdit = props.canEdit;
    var _c = React.useState(0), step = _c[0], setStep = _c[1];
    var _d = React.useState((_a = props.initialTypes) !== null && _a !== void 0 ? _a : []), types = _d[0], setTypes = _d[1];
    var _e = React.useState([]), targets = _e[0], setTargets = _e[1];
    var _f = React.useState([]), sites = _f[0], setSites = _f[1];
    var _g = React.useState(null), plan = _g[0], setPlan = _g[1];
    var _h = React.useState([]), overwrite = _h[0], setOverwrite = _h[1];
    var _j = React.useState(null), result = _j[0], setResult = _j[1];
    var _k = React.useState(null), pubStatus = _k[0], setPubStatus = _k[1];
    var _l = React.useState(''), selectedStatusType = _l[0], setSelectedStatusType = _l[1];
    var _m = React.useState(null), error = _m[0], setError = _m[1];
    var _o = React.useState(false), busy = _o[0], setBusy = _o[1];
    var loadStatus = React.useCallback(function () {
        apiGet(siteId, { action: 'publish-status' }).subscribe({
            next: function (r) {
                var _a, _b;
                setPubStatus(r);
                setSites((_a = r.sites) !== null && _a !== void 0 ? _a : []);
                if (!selectedStatusType && ((_b = r.types) === null || _b === void 0 ? void 0 : _b.length) > 0) {
                    setSelectedStatusType(r.types[0].typeId);
                }
            },
            error: function (e) { return setError(errorMessage(e)); }
        });
    }, [siteId, selectedStatusType]);
    React.useEffect(function () {
        loadStatus();
    }, [siteId]);
    var statusByType = React.useMemo(function () {
        var _a;
        var m = {};
        for (var _i = 0, _b = (_a = pubStatus === null || pubStatus === void 0 ? void 0 : pubStatus.types) !== null && _a !== void 0 ? _a : []; _i < _b.length; _i++) {
            var t = _b[_i];
            m[t.typeId] = t;
        }
        return m;
    }, [pubStatus]);
    var toggle = function (list, v) { return (list.includes(v) ? list.filter(function (x) { return x !== v; }) : __spreadArray(__spreadArray([], list, true), [v], false)); };
    var review = function () {
        setBusy(true);
        setError(null);
        apiPost(siteId, { action: 'plan', types: types, targets: targets }).subscribe({
            next: function (r) {
                setBusy(false);
                setPlan(r);
                setOverwrite([]);
                setStep(1);
            },
            error: function (e) {
                setBusy(false);
                setError(errorMessage(e));
            }
        });
    };
    var publish = function () {
        setBusy(true);
        setError(null);
        apiPost(siteId, { action: 'publish', types: types, targets: targets, overwrite: overwrite }).subscribe({
            next: function (r) {
                setBusy(false);
                setResult(r);
                setStep(2);
                props.reload();
                loadStatus();
            },
            error: function (e) {
                setBusy(false);
                setError(errorMessage(e));
            }
        });
    };
    var fileChip = function (f) {
        if (f.action === 'removed-from-model')
            return jsx(Chip, { size: "small", color: "warning", label: "Removed from model \u00B7 left in place" });
        if (f.drift)
            return jsx(Chip, { size: "small", color: "error", label: "Drift: changed by hand in target" });
        if (f.unmanaged)
            return jsx(Chip, { size: "small", color: "warning", label: "Exists in target, not from this manager" });
        if (f.action === 'create')
            return jsx(Chip, { size: "small", color: "success", label: "Create" });
        if (f.action === 'update')
            return jsx(Chip, { size: "small", color: "info", label: "Update" });
        return jsx(Chip, { size: "small", label: "Unchanged" });
    };
    var summarizeType = function (typeId) {
        var st = statusByType[typeId];
        if (!st)
            return null;
        var managed = st.projects.filter(function (p) { return p.kind === 'managed'; }).length;
        var drifted = st.projects.filter(function (p) { return p.state === 'drifted'; }).length;
        var outdated = st.projects.filter(function (p) { return p.state === 'outdated'; }).length;
        var unmanagedList = st.projects.filter(function (p) { return p.kind === 'unmanaged'; });
        var unmanaged = unmanagedList.length;
        var sources = st.projects.filter(function (p) { return p.kind === 'source'; });
        return (jsxs(Box, { sx: { display: 'inline-flex', gap: '4px', ml: '6px', flexWrap: 'wrap' }, children: [sources.length > 0 && (jsx(Tooltip, { title: 'Imported from: ' + sources.map(function (p) { return p.siteName || p.siteId; }).join(', '), children: jsx(Chip, { size: "small", variant: "outlined", label: "Source" }) })), managed > 0 && jsx(Chip, { size: "small", color: "success", variant: "outlined", label: "".concat(managed, " managed") }), outdated > 0 && jsx(Chip, { size: "small", color: "warning", label: "".concat(outdated, " outdated") }), drifted > 0 && jsx(Chip, { size: "small", color: "error", label: "".concat(drifted, " drifted") }), unmanaged > 0 && (jsx(Tooltip, { title: 'Unmanaged in: ' + unmanagedList.map(function (p) { return p.siteName || p.siteId; }).join(', '), children: jsx(Chip, { size: "small", color: "info", variant: "outlined", label: "".concat(unmanaged, " unmanaged") }) })), managed === 0 && unmanaged === 0 && jsx(Chip, { size: "small", variant: "outlined", label: "Not published yet", sx: { opacity: 0.7 } })] }));
    };
    var activeTypeStatus = (selectedStatusType && statusByType[selectedStatusType]) || ((pubStatus === null || pubStatus === void 0 ? void 0 : pubStatus.types) && pubStatus.types[0]) || null;
    return (jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', gap: '16px' }, "data-testid": "publish-view", children: [jsxs(Stepper, { activeStep: step, children: [jsx(Step, { children: jsx(StepLabel, { children: "Pick types and projects" }) }), jsx(Step, { children: jsx(StepLabel, { children: "Review closure and diff" }) }), jsx(Step, { children: jsx(StepLabel, { children: "Results" }) })] }), error && jsx(Alert, { severity: "error", children: error }), step === 0 && (jsxs(Box, { sx: { display: 'flex', gap: '16px', flexWrap: 'wrap' }, children: [jsxs(Paper, { variant: "outlined", sx: { p: '12px', flex: '1 1 340px' }, children: [jsx(Typography, { variant: "subtitle2", sx: { mb: '6px' }, children: "Types" }), model.types.map(function (t) { return (jsxs(Box, { sx: { display: 'flex', alignItems: 'center', flexWrap: 'wrap', py: '2px' }, children: [jsx(FormControlLabel, { control: jsx(Checkbox, { checked: types.includes(t.id), onChange: function () { return setTypes(toggle(types, t.id)); } }), label: "".concat(t.label || t.id, " (").concat(t.id, ")") }), summarizeType(t.id)] }, t.id)); }), model.types.length === 0 && (jsx(Typography, { variant: "body2", color: "text.secondary", children: "No types yet." }))] }), jsxs(Paper, { variant: "outlined", sx: { p: '12px', flex: '1 1 360px', maxHeight: 340, overflow: 'auto' }, children: [jsxs(Typography, { variant: "subtitle2", sx: { mb: '6px' }, children: ["Target projects (", sites.length, ")"] }), sites.map(function (s) {
                                var _a;
                                var focusTypeId = types.length === 1 ? types[0] : activeTypeStatus === null || activeTypeStatus === void 0 ? void 0 : activeTypeStatus.typeId;
                                var projStatus = focusTypeId ? (_a = statusByType[focusTypeId]) === null || _a === void 0 ? void 0 : _a.projects.find(function (p) { return p.siteId === s.siteId; }) : undefined;
                                return (jsxs(Box, { sx: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', py: '2px' }, children: [jsx(FormControlLabel, { control: jsx(Checkbox, { checked: targets.includes(s.siteId), onChange: function () { return setTargets(toggle(targets, s.siteId)); } }), label: "".concat(s.name, " (").concat(s.siteId, ")").concat(s.canWrite ? '' : ' · read only') }), projStatus && projectStatusChip(projStatus)] }, s.siteId));
                            })] }), jsx(Box, { sx: { flexBasis: '100%' }, children: jsx(Button, { variant: "contained", disabled: busy || types.length === 0 || targets.length === 0, onClick: review, children: "Review dependencies and diff" }) })] })), step === 1 && plan && (jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', gap: '12px' }, children: [jsxs(Paper, { variant: "outlined", sx: { p: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }, children: [jsx(Typography, { variant: "subtitle2", children: "Dependency closure" }), jsx(Box, { sx: { display: 'flex', gap: '6px', flexWrap: 'wrap' }, children: plan.closure.types.map(function (t) { return (jsx(Chip, { size: "small", color: plan.selected.includes(t) ? 'primary' : 'default', label: plan.selected.includes(t) ? t : "".concat(t, " (dependency)") }, t)); }) }), plan.closure.externalTypes.length > 0 && (jsxs(Alert, { severity: "warning", children: ["Referenced types not managed here (not copied): ", plan.closure.externalTypes.join(', ')] })), FRAGMENTS_ENABLED, jsxs(Typography, { variant: "body2", color: "text.secondary", children: ["Fields: ", plan.closure.fields.join(', ') || 'none'] })] }), plan.blocked && jsx(IssueList, { issues: plan.issues, title: "Blocked by validation errors" }), plan.targets.map(function (t) { return (jsxs(Paper, { variant: "outlined", sx: { p: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }, children: [jsx(Typography, { variant: "subtitle2", children: t.targetSite }), t.error && jsx(Alert, { severity: "error", children: t.error }), t.files.map(function (f) {
                                var key = "".concat(t.targetSite, ":").concat(f.path);
                                return (jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', gap: '6px' }, children: [jsxs(Box, { sx: { display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }, children: [jsx(Typography, { variant: "body2", fontWeight: 600, children: f.typeId }), jsx(Typography, { variant: "caption", color: "text.secondary", children: f.path }), fileChip(f), (f.drift || f.unmanaged) && canEdit && (jsx(FormControlLabel, { control: jsx(Checkbox, { size: "small", checked: overwrite.includes(key), onChange: function () { return setOverwrite(toggle(overwrite, key)); } }), label: "Overwrite anyway" }))] }), f.action === 'removed-from-model' && (jsxs(Typography, { variant: "caption", color: "text.secondary", children: [f.message, " Content items of this type in the target: ", f.contentCount === -1 ? 'unknown' : f.contentCount] })), f.diff && f.diff.length > 0 && jsx(DiffView, { lines: f.diff })] }, f.path));
                            })] }, t.targetSite)); }), jsxs(Box, { sx: { display: 'flex', gap: '8px' }, children: [jsx(Button, { onClick: function () { return setStep(0); }, children: "Back" }), canEdit && (jsx(Button, { variant: "contained", disabled: busy || plan.blocked, onClick: publish, children: "Push to target sandboxes" }))] })] })), step === 2 && result && (jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', gap: '12px' }, children: [result.results.map(function (r) { return (jsxs(Paper, { variant: "outlined", sx: { p: '12px' }, children: [jsx(Typography, { variant: "subtitle2", children: r.targetSite }), r.error && jsx(Alert, { severity: "error", children: r.error }), r.files.map(function (f) { return (jsxs(Typography, { variant: "body2", children: [f.typeId, ": ", f.result, f.contentCount !== undefined && f.contentCount >= 0 ? " (".concat(f.contentCount, " content item(s) in target)") : ''] }, f.path)); })] }, r.targetSite)); }), jsx(Button, { onClick: function () {
                            setStep(0);
                            setResult(null);
                            setPlan(null);
                        }, children: "Start another publish" })] })), jsxs(Paper, { variant: "outlined", sx: { p: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }, "data-testid": "where-published", children: [jsxs(Box, { sx: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }, children: [jsx(Typography, { variant: "subtitle1", fontWeight: 600, children: "Where published" }), jsx(Box, { sx: { display: 'flex', gap: '6px', flexWrap: 'wrap' }, children: ((_b = pubStatus === null || pubStatus === void 0 ? void 0 : pubStatus.types) !== null && _b !== void 0 ? _b : []).map(function (t) { return (jsx(Chip, { size: "small", color: (activeTypeStatus === null || activeTypeStatus === void 0 ? void 0 : activeTypeStatus.typeId) === t.typeId ? 'primary' : 'default', variant: (activeTypeStatus === null || activeTypeStatus === void 0 ? void 0 : activeTypeStatus.typeId) === t.typeId ? 'filled' : 'outlined', label: "".concat(t.label || t.typeId, " (").concat(t.typeId, ")"), onClick: function () { return setSelectedStatusType(t.typeId); } }, t.typeId)); }) })] }), !activeTypeStatus && (jsx(Typography, { variant: "body2", color: "text.secondary", children: "No content types in the library yet." })), activeTypeStatus && (jsxs(Table, { size: "small", children: [jsx(TableHead, { children: jsxs(TableRow, { children: [jsx(TableCell, { children: "Project" }), jsx(TableCell, { children: "Status" }), jsx(TableCell, { children: "Version / Fingerprint" }), jsx(TableCell, { children: "Last Push" })] }) }), jsx(TableBody, { children: activeTypeStatus.projects.map(function (p) {
                                    var _a;
                                    return (jsxs(TableRow, { children: [jsxs(TableCell, { children: [jsx(Typography, { variant: "body2", fontWeight: 500, children: p.siteName }), jsx(Typography, { variant: "caption", color: "text.secondary", children: p.siteId })] }), jsx(TableCell, { children: projectStatusChip(p) }), jsx(TableCell, { children: p.kind === 'managed' ? (jsxs(Typography, { variant: "caption", children: ["v", (_a = p.recordedVersion) !== null && _a !== void 0 ? _a : '?', " \u00B7 ", jsx("code", { children: p.fingerprint || '—' })] })) : (jsx(Typography, { variant: "caption", color: "text.secondary", children: "\u2014" })) }), jsx(TableCell, { children: jsx(Typography, { variant: "caption", color: "text.secondary", children: p.pushedAt || '—' }) })] }, p.siteId));
                                }) })] }))] })] }));
}

var clone = function (v) { return JSON.parse(JSON.stringify(v)); };
var same = function (a, b) { return JSON.stringify(a !== null && a !== void 0 ? a : null) === JSON.stringify(b !== null && b !== void 0 ? b : null); };
function clean(m) {
    if (m.overrides && Object.keys(m.overrides).length === 0)
        delete m.overrides;
    if (!m.control) {
        delete m.control;
        delete m.controlProperties;
    }
    if (m.controlProperties && Object.keys(m.controlProperties).length === 0)
        delete m.controlProperties;
    return m;
}
function baseId(f) {
    return f.xmlId || xmlIdOf(f);
}
function display(v) {
    if (v === undefined || v === null || v === '')
        return '—';
    if (typeof v === 'boolean')
        return v ? 'Yes' : 'No';
    if (typeof v === 'object')
        return JSON.stringify(v);
    return String(v);
}
function StudioIcon(_a) {
    var _b, _c, _d;
    var name = _a.name, fallback = _a.fallback;
    var icons = (_b = window.craftercms) === null || _b === void 0 ? void 0 : _b.icons;
    var C = (_d = (_c = icons === null || icons === void 0 ? void 0 : icons[name]) === null || _c === void 0 ? void 0 : _c.default) !== null && _d !== void 0 ? _d : icons === null || icons === void 0 ? void 0 : icons[name];
    if (typeof C !== 'function' && !(typeof C === 'object' && C !== null && '$typeof' in C)) {
        return jsx(Icon, { children: fallback });
    }
    return (jsx(React.Suspense, { fallback: null, children: jsx(C, { fontSize: "small" }) }));
}
function ControlIcon(_a) {
    var control = _a.control;
    var name = control === 'repeat' ? 'RepeatGroup' : control === 'node-selector' ? 'NodeSelector' : 'ContentTypeField';
    return jsx(StudioIcon, { name: name, fallback: jsx(ArticleRoundedIcon, { fontSize: "small" }) });
}
function PanelSection(_a) {
    var title = _a.title, children = _a.children, action = _a.action;
    return (jsxs(Box, { sx: { mb: 2, bgcolor: 'background.paper', borderRadius: 1, boxShadow: 1, overflow: 'hidden' }, children: [jsxs(Box, { sx: { px: 2, py: 1.25, display: 'flex', alignItems: 'center', gap: 1 }, children: [jsx(Typography, { sx: { flexGrow: 1 }, children: title }), action] }), jsx(Box, { sx: { px: 2, pb: 2, pt: 1, display: 'flex', flexDirection: 'column', gap: 2 }, children: children })] }));
}
function ReadOnly(_a) {
    var label = _a.label, value = _a.value;
    var text = display(value);
    return jsx(TextField, { fullWidth: true, size: "small", label: label, value: text, multiline: text.length > 80 || text.indexOf('\n') >= 0, slotProps: { input: { readOnly: true } }, InputLabelProps: { shrink: true } });
}
function TypeBuilder(props) {
    var _a, _b, _c, _d, _e, _f;
    var draft = props.draft, model = props.model, canEdit = props.canEdit, isNew = props.isNew, update = props.update;
    var theme = useTheme();
    var dark = theme.palette.mode === 'dark';
    var fields = React.useMemo(function () { var _a; return new Map(((_a = model.fields) !== null && _a !== void 0 ? _a : []).map(function (f) { return [f.id, f]; })); }, [model.fields]);
    var _g = React.useState(isNew ? { kind: 'type' } : null), selection = _g[0], setSelection = _g[1];
    var _h = React.useState({}), expanded = _h[0], setExpanded = _h[1];
    var _j = React.useState(null), picker = _j[0], setPicker = _j[1];
    var _k = React.useState(''), search = _k[0], setSearch = _k[1];
    var _l = React.useState(''), controlFilter = _l[0], setControlFilter = _l[1];
    var _m = React.useState(null), deleteMenu = _m[0], setDeleteMenu = _m[1];
    var _o = React.useState(null), drag = _o[0], setDrag = _o[1];
    var _p = React.useState(null), dropHint = _p[0], setDropHint = _p[1];
    var container = React.useRef(null);
    var _q = React.useState(1200), width = _q[0], setWidth = _q[1];
    React.useEffect(function () {
        var el = container.current;
        if (!el)
            return;
        var measure = function () { return setWidth(el.getBoundingClientRect().width); };
        measure();
        var observer = new ResizeObserver(measure);
        observer.observe(el);
        return function () { return observer.disconnect(); };
    }, []);
    React.useEffect(function () {
        if (isNew)
            setSelection({ kind: 'type' });
    }, [isNew]);
    var fieldOf = function (m) { return (m && m.kind === 'field' ? fields.get(m.ref) : undefined); };
    var controlOf = function (m) {
        var _a;
        var f = fieldOf(m);
        return String(((_a = m.overrides) === null || _a === void 0 ? void 0 : _a.control) || m.control || (f === null || f === void 0 ? void 0 : f.control) || 'input');
    };
    var nameOf = function (m) {
        var _a;
        var f = fieldOf(m);
        return String(((_a = m.overrides) === null || _a === void 0 ? void 0 : _a.xmlId) || (f ? baseId(f) : m.ref));
    };
    var requiredOf = function (m) {
        var _a, _b;
        var v = (_a = m.overrides) === null || _a === void 0 ? void 0 : _a.required;
        return v != null ? v === true || String(v) === 'true' : !!((_b = fieldOf(m)) === null || _b === void 0 ? void 0 : _b.required);
    };
    var childrenOf = function (m) {
        var _a, _b, _c;
        var f = fieldOf(m);
        var list = Array.isArray((_a = m.overrides) === null || _a === void 0 ? void 0 : _a.members) ? m.overrides.members : (_b = f === null || f === void 0 ? void 0 : f.members) !== null && _b !== void 0 ? _b : [];
        var extra = (_c = m.overrides) === null || _c === void 0 ? void 0 : _c.children;
        if (!extra || typeof extra !== 'object')
            return list;
        return list.map(function (c) { var _a; return (extra[c.ref] && typeof extra[c.ref] === 'object' ? __assign(__assign({}, c), { overrides: __assign(__assign({}, ((_a = c.overrides) !== null && _a !== void 0 ? _a : {})), extra[c.ref]) }) : c); });
    };
    var isOverridden = function (m) {
        var f = fieldOf(m);
        return !!((f && controlOf(m) !== f.control) ||
            (m.controlProperties && Object.keys(m.controlProperties).length) ||
            (m.overrides && Object.keys(m.overrides).length));
    };
    var getMember = function (section, path) {
        var _a;
        var m = (_a = draft.sections[section]) === null || _a === void 0 ? void 0 : _a.members[path[0]];
        for (var i = 1; i < path.length && m; i++)
            m = childrenOf(m)[path[i]];
        return m;
    };
    // Rewrite only the affected branches. Edits inside a repeat group are stored on this type's placement.
    var changeList = function (section, parent, change) {
        if (!canEdit)
            return;
        var sections = clone(draft.sections);
        if (!sections[section])
            return;
        var setChildren = function (m, list) {
            var _a;
            m.overrides = __assign(__assign({}, ((_a = m.overrides) !== null && _a !== void 0 ? _a : {})), { members: clone(list) });
            delete m.overrides.children;
        };
        var list = sections[section].members;
        var owner = null;
        if (parent) {
            // Locate owners by walking; clone child lists before mutating.
            var current = sections[section].members[parent[0]];
            for (var i = 0; i < parent.length && current; i++) {
                owner = current;
                var kids = clone(childrenOf(current));
                setChildren(current, kids);
                list = current.overrides.members;
                if (i + 1 < parent.length)
                    current = list[parent[i + 1]];
            }
        }
        var next = change(clone(list));
        if (owner)
            owner.overrides.members = next;
        else
            sections[section].members = next;
        update({ sections: sections });
    };
    var getList = function (section, parent) {
        var _a, _b;
        if (!parent)
            return (_b = (_a = draft.sections[section]) === null || _a === void 0 ? void 0 : _a.members) !== null && _b !== void 0 ? _b : [];
        var p = getMember(section, parent);
        return p ? childrenOf(p) : [];
    };
    var changeMember = function (section, path, change) {
        var parent = path.length > 1 ? path.slice(0, -1) : null;
        var index = path[path.length - 1];
        changeList(section, parent, function (list) { return list.map(function (m, i) { return (i === index ? clean(change(clone(m))) : m); }); });
    };
    var changeSection = function (section, patch) {
        return update({ sections: draft.sections.map(function (s, i) { return (i === section ? __assign(__assign({}, s), patch) : s); }) });
    };
    var isExpanded = function (i) { var _a; return (_a = expanded[i]) !== null && _a !== void 0 ? _a : true; };
    var scopeIds = function (list) { return new Set(list.map(nameOf)); };
    var contains = function (f, target, seen) {
        var _a;
        if (seen === void 0) { seen = new Set(); }
        if (!f || seen.has(f.id))
            return false;
        if (f.id === target)
            return true;
        seen.add(f.id);
        return ((_a = f.members) !== null && _a !== void 0 ? _a : []).some(function (c) { return c.kind === 'field' && contains(fields.get(c.ref), target, seen); });
    };
    var blocked = function (f, target) {
        var _a;
        var list = getList(target.section, (_a = target.parent) !== null && _a !== void 0 ? _a : null);
        if (scopeIds(list).has(baseId(f)))
            return 'Already in this ' + (target.parent ? 'repeat group' : 'section');
        if (!target.parent) {
            if (draft.sections.some(function (s) { return s.members.some(function (m) { return nameOf(m) === baseId(f); }); }))
                return 'Already used in this type';
        }
        else {
            for (var i = 1; i <= target.parent.length; i++) {
                var ancestor = getMember(target.section, target.parent.slice(0, i));
                if (ancestor && contains(f, ancestor.ref))
                    return 'Would create a repeat cycle';
            }
        }
        return null;
    };
    var openPicker = function (section, parent) {
        setSearch('');
        setControlFilter('');
        setPicker({ section: section, parent: parent });
    };
    var insert = function (target, f) {
        var _a;
        var parent = (_a = target.parent) !== null && _a !== void 0 ? _a : null;
        var index = getList(target.section, parent).length;
        changeList(target.section, parent, function (list) { return __spreadArray(__spreadArray([], list, true), [{ kind: 'field', ref: f.id }], false); });
        setPicker(null);
        setExpanded(function (e) {
            var _a;
            return (__assign(__assign({}, e), (_a = {}, _a[target.section] = true, _a)));
        });
        setSelection({ kind: 'field', section: target.section, path: __spreadArray(__spreadArray([], (parent !== null && parent !== void 0 ? parent : []), true), [index], false) });
    };
    var removeAt = function (section, path) {
        var parent = path.length > 1 ? path.slice(0, -1) : null;
        var index = path[path.length - 1];
        changeList(section, parent, function (list) { return list.filter(function (_, i) { return i !== index; }); });
        setSelection(null);
    };
    var moveTop = function (fromSection, fromIndex, toSection, toIndex) {
        var _a;
        if (!canEdit)
            return;
        var sections = clone(draft.sections);
        var item = (_a = sections[fromSection]) === null || _a === void 0 ? void 0 : _a.members[fromIndex];
        if (!item || !sections[toSection])
            return;
        sections[fromSection].members.splice(fromIndex, 1);
        var index = toIndex;
        if (fromSection === toSection && fromIndex < toIndex)
            index--;
        index = Math.max(0, Math.min(index, sections[toSection].members.length));
        sections[toSection].members.splice(index, 0, item);
        update({ sections: sections });
        setSelection({ kind: 'field', section: toSection, path: [index] });
    };
    var dropAt = function (section, parent, index) {
        var d = drag;
        setDrag(null);
        setDropHint(null);
        if (!d || !canEdit)
            return;
        if (!d.parent && !parent) {
            moveTop(d.section, d.index, section, index);
        }
        else if (d.parent && parent && d.section === section && same(d.parent, parent)) {
            changeList(section, parent, function (list) {
                var item = list.splice(d.index, 1)[0];
                var at = index;
                if (d.index < index)
                    at--;
                list.splice(Math.max(0, Math.min(at, list.length)), 0, item);
                return list;
            });
            setSelection(null);
        }
    };
    var canDrop = function (section, parent) {
        return !!drag && canEdit && ((!drag.parent && !parent) || (drag.section === section && same(drag.parent, parent)));
    };
    var dropProps = function (section, parent, index, key, positional) {
        if (positional === void 0) { positional = false; }
        return ({
            onDragOver: function (e) {
                var library = e.dataTransfer.types.indexOf('application/x-content-model-field') >= 0;
                if (!canEdit || (!library && !canDrop(section, parent)))
                    return;
                e.preventDefault();
                e.stopPropagation();
                e.dataTransfer.dropEffect = library ? 'copy' : 'move';
                setDropHint(key);
            },
            onDrop: function (e) {
                e.preventDefault();
                e.stopPropagation();
                var library = e.dataTransfer.getData('application/x-content-model-field');
                var at = index;
                if (positional) {
                    var rect = e.currentTarget.getBoundingClientRect();
                    if (e.clientY > rect.top + rect.height / 2)
                        at++;
                }
                if (library && canEdit) {
                    var f_1 = fields.get(library);
                    var target = { section: section, parent: parent !== null && parent !== void 0 ? parent : undefined };
                    if (f_1 && !blocked(f_1, target)) {
                        changeList(section, parent, function (list) {
                            list.splice(Math.min(at, list.length), 0, { kind: 'field', ref: f_1.id });
                            return list;
                        });
                        setSelection({ kind: 'field', section: section, path: __spreadArray(__spreadArray([], (parent !== null && parent !== void 0 ? parent : []), true), [at], false) });
                    }
                    setDrag(null);
                    setDropHint(null);
                    return;
                }
                dropAt(section, parent, at);
            }
        });
    };
    var move = function (section, path, delta) {
        var parent = path.length > 1 ? path.slice(0, -1) : null;
        var i = path[path.length - 1];
        var j = i + delta;
        if (j < 0 || j >= getList(section, parent).length)
            return;
        changeList(section, parent, function (list) {
            var _a;
            _a = [list[j], list[i]], list[i] = _a[0], list[j] = _a[1];
            return list;
        });
        setSelection({ kind: 'field', section: section, path: __spreadArray(__spreadArray([], (parent !== null && parent !== void 0 ? parent : []), true), [j], false) });
    };
    var renderMember = function (m, section, path, ancestors) {
        var _a, _b, _c;
        if (ancestors === void 0) { ancestors = []; }
        if (m.kind === 'fragment' && !FRAGMENTS_ENABLED)
            return null;
        var f = fieldOf(m);
        var fr = m.kind === 'fragment' ? model.fragments.find(function (x) { return x.id === m.ref; }) : undefined;
        var control = controlOf(m);
        var repeat = !!f && control === 'repeat';
        var parent = path.length > 1 ? path.slice(0, -1) : null;
        var index = path[path.length - 1];
        var key = section + ':' + path.join('.');
        var selected = (selection === null || selection === void 0 ? void 0 : selection.kind) === 'field' && selection.section === section && same(selection.path, path);
        var missing = !f && !fr;
        var required = f ? requiredOf(m) : false;
        var select = function () { return setSelection({ kind: 'field', section: section, path: path }); };
        return (jsxs(Box, __assign({ sx: {
                position: 'relative',
                mb: 1,
                width: '100%',
                bgcolor: selected ? 'action.selected' : dark ? 'grey.800' : 'grey.200',
                borderRadius: repeat ? 2 : 10,
                border: '1px solid',
                borderColor: missing ? 'error.main' : selected ? 'primary.main' : 'transparent',
                outline: dropHint === key ? '2px dashed' : undefined,
                outlineColor: 'primary.main',
                overflow: 'hidden'
            } }, dropProps(section, parent, index, key, true), { children: [jsxs(Box, { sx: {
                        display: 'flex',
                        alignItems: 'center',
                        '&:hover': selected ? undefined : { bgcolor: 'action.hover' },
                        '&:hover .type-builder-row-actions, &:focus-within .type-builder-row-actions': { opacity: 1 }
                    }, children: [canEdit && (jsx(Box, { component: "span", draggable: true, "aria-label": "Drag to reorder", title: "Drag to reorder", onDragStart: function (e) {
                                e.stopPropagation();
                                setDrag({ section: section, parent: parent, index: index });
                                e.dataTransfer.effectAllowed = 'move';
                                e.dataTransfer.setData('text/plain', key);
                            }, onDragEnd: function () {
                                setDrag(null);
                                setDropHint(null);
                            }, sx: { display: 'flex', alignItems: 'center', pl: 1, cursor: 'grab', color: 'text.secondary', alignSelf: 'stretch' }, children: jsx(Icon, { children: jsx(DragIndicatorRoundedIcon, { fontSize: "small" }) }) })), jsxs(ButtonBase, { onClick: select, "aria-pressed": selected, sx: { flex: 1, minWidth: 0, px: 1.5, pl: canEdit ? 0.75 : 1.5, py: 0.75, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 1, textAlign: 'left' }, children: [jsxs(Box, { sx: { display: 'flex', alignItems: 'center', gap: 0.75, minWidth: 0, flexWrap: 'wrap' }, children: [jsx(Box, { sx: { display: 'flex', color: 'text.secondary' }, children: jsx(ControlIcon, { control: control }) }), jsxs(Typography, { component: "strong", sx: { fontWeight: 600 }, color: missing ? 'error' : 'text.primary', children: [missing ? 'Missing field "' + m.ref + '"' : f ? String((_c = (_b = (_a = m.overrides) === null || _a === void 0 ? void 0 : _a.label) !== null && _b !== void 0 ? _b : f.label) !== null && _c !== void 0 ? _c : f.id) : fr.label, required && (jsx(Box, { component: "span", sx: { color: 'error.main', ml: 0.25 }, "aria-label": "required", children: "*" }))] }), jsxs(Typography, { component: "span", variant: "body2", children: ["(", nameOf(m), ")"] }), isOverridden(m) && jsx(Chip, { size: "small", color: "secondary", variant: "outlined", label: "overridden", sx: { height: 20 } })] }), jsx(Typography, { variant: "body2", color: "text.secondary", children: getControlSpec(control).label })] }), canEdit && (jsxs(Box, { className: "type-builder-row-actions", sx: { display: 'flex', pr: 0.5, opacity: selected ? 1 : 0.35 }, children: [jsx(IconButton, { size: "small", "aria-label": "Move up", disabled: index === 0, onClick: function () { return move(section, path, -1); }, sx: { p: 0.25 }, children: jsx(Icon, { children: jsx(ArrowUpwardRoundedIcon, { sx: { fontSize: 16 } }) }) }), jsx(IconButton, { size: "small", "aria-label": "Move down", disabled: index === getList(section, parent).length - 1, onClick: function () { return move(section, path, 1); }, sx: { p: 0.25 }, children: jsx(Icon, { children: jsx(ArrowDownwardRoundedIcon, { sx: { fontSize: 16 } }) }) })] }))] }), repeat && !ancestors.includes(m.ref) && (jsxs(Box, __assign({ sx: { p: 1, pt: 0, '& > :empty-marker': { display: 'none' } } }, dropProps(section, path, childrenOf(m).length, key + ':children'), { children: [childrenOf(m).map(function (c, ci) { return renderMember(c, section, __spreadArray(__spreadArray([], path, true), [ci], false), __spreadArray(__spreadArray([], ancestors, true), [m.ref], false)); }), canEdit && (jsx(Button, { size: "small", onClick: function () { return openPicker(section, path); }, children: "Add Field" }))] })))] }), key));
    };
    var systemRow = function (label, id, required, control) { return (jsxs(Box, { sx: { mb: 1, px: 1.5, py: 0.75, borderRadius: 10, bgcolor: dark ? 'grey.800' : 'grey.200', display: 'flex', justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }, children: [jsxs(Box, { sx: { display: 'flex', alignItems: 'center', gap: 0.5 }, children: [jsxs(Typography, { component: "strong", sx: { fontWeight: 600 }, children: [label, required && (jsx(Box, { component: "span", sx: { color: 'error.main' }, children: "*" }))] }), jsxs(Typography, { component: "span", variant: "body2", children: ["(", id, ")"] })] }), jsxs(Typography, { variant: "body2", color: "text.secondary", children: [control, " \u00B7 automatic"] })] }, id)); };
    var reorderSections = function (from, to) {
        var _a;
        if (to < 0 || to >= draft.sections.length)
            return;
        var sections = draft.sections.slice();
        _a = [sections[to], sections[from]], sections[from] = _a[0], sections[to] = _a[1];
        update({ sections: sections });
        setExpanded({});
        setSelection({ kind: 'section', section: to });
    };
    var removeSelected = function () {
        setDeleteMenu(null);
        if (!selection)
            return;
        if (selection.kind === 'section') {
            update({ sections: draft.sections.filter(function (_, i) { return i !== selection.section; }) });
            setExpanded({});
            setSelection(null);
        }
        else if (selection.kind === 'field')
            removeAt(selection.section, selection.path);
    };
    var renderFieldPanel = function (section, path, m) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q;
        var f = fieldOf(m);
        if (!f) {
            return (jsx(PanelSection, { title: "Field", children: jsxs(Typography, { color: "error", children: ["Missing field \"", m.ref, "\""] }) }));
        }
        var ov = (_a = m.overrides) !== null && _a !== void 0 ? _a : {};
        var control = controlOf(m);
        var prim = ((_b = model.primitives) !== null && _b !== void 0 ? _b : []).find(function (p) { return p.id === f.primitive; });
        var compatible = Array.from(new Set(__spreadArray(__spreadArray(__spreadArray([], ((_c = prim === null || prim === void 0 ? void 0 : prim.controls) !== null && _c !== void 0 ? _c : [f.control]), true), [f.control], false), (f.id === 'file-name' ? ['file-name', 'auto-filename'] : []), true)));
        var spec = getControlSpec(control);
        var choices = compatible.indexOf(control) >= 0 ? compatible : __spreadArray(__spreadArray([], compatible, true), [control], false);
        var edit = function (fn) {
            return changeMember(section, path, function (next) {
                fn(next);
                return next;
            });
        };
        var setOverride = function (key, value) {
            return edit(function (next) {
                var _a;
                var o = __assign({}, ((_a = next.overrides) !== null && _a !== void 0 ? _a : {}));
                if (value === undefined)
                    delete o[key];
                else
                    o[key] = value;
                next.overrides = o;
            });
        };
        var overridden = isOverridden(m);
        var setControl = function (nextControl) {
            return edit(function (next) {
                var _a;
                delete next.control;
                delete next.controlProperties;
                var o = __assign({}, ((_a = next.overrides) !== null && _a !== void 0 ? _a : {}));
                delete o.control;
                if (o.properties) {
                    var properties_1 = __assign({}, o.properties);
                    getPropertyDescriptors(control).properties.forEach(function (p) {
                        delete properties_1[p.key];
                    });
                    if (Object.keys(properties_1).length)
                        o.properties = properties_1;
                    else
                        delete o.properties;
                }
                if (nextControl !== f.control) {
                    // Keep structural repeat members visible when changing to or from a repeat control.
                    next.control = nextControl;
                }
                next.overrides = o;
            });
        };
        var reset = function () {
            return edit(function (next) {
                var _a;
                delete next.control;
                delete next.controlProperties;
                var old = (_a = next.overrides) !== null && _a !== void 0 ? _a : {};
                var keep = {};
                // Node-selector configuration and repeat-group membership are separate from these overrides.
                ['allowedTypes', 'itemMode', 'members', 'children'].forEach(function (k) {
                    if (old[k] !== undefined)
                        keep[k] = old[k];
                });
                next.overrides = keep;
            });
        };
        var effectiveProps = __assign({}, ((_d = f.properties) !== null && _d !== void 0 ? _d : {}));
        if (control !== f.control)
            Object.assign(effectiveProps, (_e = m.controlProperties) !== null && _e !== void 0 ? _e : {});
        Object.entries((_f = ov.properties) !== null && _f !== void 0 ? _f : {}).forEach(function (_a) {
            var k = _a[0], v = _a[1];
            if (v === null)
                delete effectiveProps[k];
            else
                effectiveProps[k] = v;
        });
        var variable = nameOf(m);
        var variableValid = /^[A-Za-z_][A-Za-z0-9_.-]*$/.test(variable);
        var node = control === 'node-selector' || f.control === 'node-selector';
        var constraintEntries = Object.entries((_g = f.constraints) !== null && _g !== void 0 ? _g : {});
        var libraryConstraints = getControlSpec(f.control).constraints;
        return (jsxs(Fragment, { children: [jsxs(Box, { sx: { display: 'flex', alignItems: 'center', gap: 2, px: 2, pb: 2 }, children: [jsx(ControlIcon, { control: control }), jsxs(Box, { sx: { flexGrow: 1 }, children: [jsx(Typography, { children: spec.label }), jsx(Typography, { variant: "body2", color: "text.secondary", children: spec.description || control })] }), overridden && jsx(Chip, { size: "small", color: "secondary", variant: "outlined", label: "overridden" })] }), jsxs(PanelSection, { title: "Library Field", action: jsx(Link, { component: "button", type: "button", underline: "hover", onClick: function () { return props.onEditField(f); }, children: canEdit ? 'Edit field' : 'View field' }), children: [jsx(Typography, { variant: "body2", color: "text.secondary", sx: { mt: -1 }, children: "Editing the library field updates every type using it." }), jsx(ReadOnly, { label: "Label", value: (_h = ov.label) !== null && _h !== void 0 ? _h : f.label }), jsx(ReadOnly, { label: "Help", value: (_j = ov.help) !== null && _j !== void 0 ? _j : f.help }), jsx(ReadOnly, { label: "Default value", value: (_k = ov.defaultValue) !== null && _k !== void 0 ? _k : f.defaultValue }), jsxs(Box, { children: [jsx(Typography, { variant: "subtitle2", sx: { mb: 0.5 }, children: "Constraints" }), constraintEntries.length === 0 ? (jsx(Typography, { variant: "body2", color: "text.secondary", children: "No constraints" })) : (constraintEntries.map(function (_a) {
                                    var _b, _c;
                                    var k = _a[0], v = _a[1];
                                    return (jsxs(Box, { sx: { display: 'flex', justifyContent: 'space-between', gap: 2, py: 0.25 }, children: [jsx(Typography, { variant: "body2", color: "text.secondary", children: (_c = (_b = libraryConstraints.find(function (c) { return c.key === k; })) === null || _b === void 0 ? void 0 : _b.label) !== null && _c !== void 0 ? _c : k }), jsx(Typography, { variant: "body2", children: display(v) })] }, k));
                                })), jsxs(Box, { sx: { display: 'flex', justifyContent: 'space-between', gap: 2, py: 0.25 }, children: [jsx(Typography, { variant: "body2", color: "text.secondary", children: "Required by default" }), jsx(Typography, { variant: "body2", children: f.required ? 'Yes' : 'No' })] })] })] }), jsxs(PanelSection, { title: "Overrides for this type", action: jsxs(Box, { sx: { display: 'flex', alignItems: 'center', gap: 1 }, children: [overridden && jsx(Chip, { size: "small", color: "secondary", variant: "outlined", label: "overridden" }), jsx(Button, { size: "small", disabled: !canEdit || !overridden, onClick: reset, children: "Reset" })] }), children: [jsx(TextField, { fullWidth: true, size: "small", label: "Variable Name", value: variable, disabled: !canEdit, error: !variableValid, helperText: variableValid
                                ? 'Library default: ' + baseId(f)
                                : 'Use letters, numbers, underscores, hyphens or periods, starting with a letter or underscore.', onChange: function (e) {
                                var value = e.target.value;
                                setOverride('xmlId', value === baseId(f) || value === '' ? undefined : value);
                            } }), jsxs(TextField, { select: true, fullWidth: true, size: "small", label: "Required", value: ov.required == null ? 'default' : requiredOf(m) ? 'required' : 'optional', disabled: !canEdit, onChange: function (e) { return setOverride('required', e.target.value === 'default' ? undefined : e.target.value === 'required'); }, children: [jsxs(MenuItem, { value: "default", children: ["Use library default (", f.required ? 'required' : 'optional', ")"] }), jsx(MenuItem, { value: "required", children: "Required" }), jsx(MenuItem, { value: "optional", children: "Optional" })] }), jsx(TextField, { select: true, fullWidth: true, size: "small", label: "Control", value: control, disabled: !canEdit, onChange: function (e) { return setControl(e.target.value); }, children: choices.map(function (c) { return (jsxs(MenuItem, { value: c, disabled: compatible.indexOf(c) < 0, children: [getControlSpec(c).label, c === f.control ? ' (default)' : compatible.indexOf(c) < 0 ? ' (imported)' : ''] }, c)); }) }), node && (jsx(Button, { size: "small", sx: { alignSelf: 'flex-start' }, onClick: function () { return props.onEditField(f); }, children: "Node selector settings are in the library field" }))] }), ['properties', 'constraints'].map(function (bag) {
                    var _a, _b, _c, _d;
                    var base = {};
                    if (bag === 'properties') {
                        Object.assign(base, (_a = f.properties) !== null && _a !== void 0 ? _a : {});
                        if (control !== f.control)
                            Object.assign(base, (_b = m.controlProperties) !== null && _b !== void 0 ? _b : {});
                    }
                    else {
                        Object.assign(base, (_c = f.constraints) !== null && _c !== void 0 ? _c : {});
                    }
                    var current = __assign({}, base);
                    var overrides = (_d = ov[bag]) !== null && _d !== void 0 ? _d : {};
                    Object.entries(overrides).forEach(function (_a) {
                        var k = _a[0], v = _a[1];
                        if (v === null)
                            delete current[k];
                        else
                            current[k] = v;
                    });
                    var descriptors = getPropertyDescriptors(control)[bag];
                    if (bag === 'constraints' &&
                        descriptors.length === 0 &&
                        Object.keys(current).filter(function (k) { return k !== 'required'; }).length === 0) {
                        return null;
                    }
                    return (jsx(PanelSection, { title: bag === 'properties' ? 'Options' : 'Constraints', children: jsx(PropertiesPanel, { control: control, kind: bag, value: current, disabled: !canEdit, overridden: Object.keys(overrides), onChange: function (next, changedKey, changedValue) {
                                return edit(function (member) {
                                    var _a, _b;
                                    var o = __assign({}, ((_a = member.overrides) !== null && _a !== void 0 ? _a : {}));
                                    var values = __assign({}, ((_b = o[bag]) !== null && _b !== void 0 ? _b : {}));
                                    Array.from(new Set(__spreadArray(__spreadArray([], Object.keys(current), true), Object.keys(next), true))).forEach(function (k) {
                                        var before = Object.prototype.hasOwnProperty.call(current, k);
                                        var after = Object.prototype.hasOwnProperty.call(next, k);
                                        if (!after && before) {
                                            if (Object.prototype.hasOwnProperty.call(base, k))
                                                values[k] = null;
                                            else
                                                delete values[k];
                                        }
                                        else if (after && (!before || JSON.stringify(current[k]) !== JSON.stringify(next[k]) || k === changedKey)) {
                                            values[k] = next[k];
                                        }
                                    });
                                    if (changedValue !== undefined && changedKey && !Object.prototype.hasOwnProperty.call(next, changedKey)) {
                                        values[changedKey] = changedValue;
                                    }
                                    o[bag] = values;
                                    member.overrides = o;
                                });
                            }, onReset: function (k) {
                                return edit(function (member) {
                                    var _a, _b;
                                    var o = __assign({}, ((_a = member.overrides) !== null && _a !== void 0 ? _a : {}));
                                    var values = __assign({}, ((_b = o[bag]) !== null && _b !== void 0 ? _b : {}));
                                    delete values[k];
                                    if (Object.keys(values).length)
                                        o[bag] = values;
                                    else
                                        delete o[bag];
                                    member.overrides = o;
                                });
                            } }, control + ':' + bag) }, bag));
                }), node && (jsxs(PanelSection, { title: "Node Selector", children: [jsx(ReadOnly, { label: "Item mode", value: (_l = ov.itemMode) !== null && _l !== void 0 ? _l : (f.itemMode || 'shared') }), jsxs(Box, { children: [jsx(Typography, { variant: "subtitle2", sx: { mb: 1 }, children: "Allowed types" }), jsxs(Box, { sx: { display: 'flex', gap: 0.75, flexWrap: 'wrap' }, children: [((_o = (_m = ov.allowedTypes) !== null && _m !== void 0 ? _m : f.allowedTypes) !== null && _o !== void 0 ? _o : []).map(function (t) {
                                            var _a;
                                            return (jsx(Chip, { size: "small", label: ((_a = model.types.find(function (x) { return x.id === t; })) === null || _a === void 0 ? void 0 : _a.label) || t }, t));
                                        }), ((_q = (_p = ov.allowedTypes) !== null && _p !== void 0 ? _p : f.allowedTypes) !== null && _q !== void 0 ? _q : []).length === 0 && (jsx(Typography, { variant: "body2", color: "text.secondary", children: "None" }))] })] })] })), path.length === 1 && canEdit && draft.sections.length > 1 && (jsx(PanelSection, { title: "Move", children: jsx(TextField, { select: true, fullWidth: true, size: "small", label: "Section", value: section, onChange: function (e) {
                            var to = Number(e.target.value);
                            if (to !== section)
                                moveTop(section, path[0], to, draft.sections[to].members.length);
                        }, children: draft.sections.map(function (s, i) { return (jsx(MenuItem, { value: i, children: s.title || 'Section ' + (i + 1) }, i)); }) }) }))] }));
    };
    var panel = null;
    var panelTitle = '';
    if ((selection === null || selection === void 0 ? void 0 : selection.kind) === 'type') {
        panelTitle = 'Edit Type';
        panel = (jsxs(PanelSection, { title: "Basic Properties", children: [jsx(TextField, { fullWidth: true, size: "small", label: "Content type", value: draft.id, disabled: !isNew || !canEdit, onChange: function (e) {
                        var id = e.target.value;
                        update({ id: id, objectType: id.startsWith('/component/') ? 'component' : 'page' });
                    }, helperText: "/page/name or /component/name" }), jsx(TextField, { fullWidth: true, size: "small", label: "Label", value: draft.label, disabled: !canEdit, onChange: function (e) { return update({ label: e.target.value }); } }), jsx(TextField, { fullWidth: true, size: "small", multiline: true, minRows: 2, label: "Description", value: draft.description, disabled: !canEdit, onChange: function (e) { return update({ description: e.target.value }); } }), jsx(TextField, { fullWidth: true, size: "small", label: "Display template", value: draft.displayTemplate, disabled: !canEdit, onChange: function (e) { return update({ displayTemplate: e.target.value }); } }), jsx(FormControlLabel, { control: jsx(Checkbox, { checked: draft.previewable !== false, disabled: !canEdit, onChange: function (e) { return update({ previewable: e.target.checked }); } }), label: "Previewable" }), jsx(FormControlLabel, { control: jsx(Checkbox, { checked: !!draft.quickCreate, disabled: !canEdit, onChange: function (e) { return update({ quickCreate: e.target.checked }); } }), label: "Quick create" }), draft.quickCreate && (jsx(TextField, { fullWidth: true, size: "small", label: "Quick create path", value: draft.quickCreatePath, disabled: !canEdit, onChange: function (e) { return update({ quickCreatePath: e.target.value }); } }))] }));
    }
    else if ((selection === null || selection === void 0 ? void 0 : selection.kind) === 'section' && draft.sections[selection.section]) {
        var si_1 = selection.section;
        var s = draft.sections[si_1];
        panelTitle = 'Edit Section';
        panel = (jsxs(PanelSection, { title: "Basic Properties", children: [jsx(TextField, { fullWidth: true, size: "small", label: "Title", value: s.title, disabled: !canEdit, onChange: function (e) { return changeSection(si_1, { title: e.target.value }); } }), jsx(TextField, { fullWidth: true, size: "small", multiline: true, minRows: 3, label: "Description", value: (_a = s.description) !== null && _a !== void 0 ? _a : '', disabled: !canEdit, onChange: function (e) { return changeSection(si_1, { description: e.target.value }); } }), jsx(FormControlLabel, { control: jsx(Checkbox, { checked: (_b = s.defaultOpen) !== null && _b !== void 0 ? _b : si_1 === 0, disabled: !canEdit, onChange: function (e) {
                            changeSection(si_1, { defaultOpen: e.target.checked });
                            setExpanded(function (x) {
                                var _a;
                                return (__assign(__assign({}, x), (_a = {}, _a[si_1] = e.target.checked, _a)));
                            });
                        } }), label: "Expand by default" }), jsx(Typography, { variant: "body2", color: "text.secondary", sx: { mt: '-12px !important' }, children: "Show this section expanded when the content type is displayed in the content form." }), canEdit && (jsxs(Box, { sx: { display: 'flex', gap: 1 }, children: [jsx(Button, { size: "small", disabled: si_1 === 0, onClick: function () { return reorderSections(si_1, si_1 - 1); }, children: "Move section up" }), jsx(Button, { size: "small", disabled: si_1 === draft.sections.length - 1, onClick: function () { return reorderSections(si_1, si_1 + 1); }, children: "Move section down" })] }))] }));
    }
    else if ((selection === null || selection === void 0 ? void 0 : selection.kind) === 'field') {
        var m = getMember(selection.section, selection.path);
        if (m) {
            panelTitle = 'Edit Field';
            panel = renderFieldPanel(selection.section, selection.path, m);
        }
    }
    var allTop = new Set();
    ((_c = draft.sections) !== null && _c !== void 0 ? _c : []).forEach(function (s) { var _a; return ((_a = s.members) !== null && _a !== void 0 ? _a : []).forEach(function (m) { return allTop.add(nameOf(m)); }); });
    var narrow = width < 760;
    var panelContent = panel ? (jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0, bgcolor: 'background.default' }, children: [jsxs(Box, { sx: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1.5, px: 2.5, gap: 1 }, children: [jsxs(Box, { sx: { minWidth: 0 }, children: [jsx(Typography, { variant: "h6", children: panelTitle }), selection && selection.kind !== 'type' && (jsxs(Typography, { variant: "body2", color: "text.secondary", noWrap: true, children: [(_d = draft.sections[selection.section]) === null || _d === void 0 ? void 0 : _d.title, selection.kind === 'field'
                                        ? selection.path
                                            .map(function (_, i) {
                                            var _a;
                                            var m = getMember(selection.section, selection.path.slice(0, i + 1));
                                            return m ? ' › ' + (((_a = fieldOf(m)) === null || _a === void 0 ? void 0 : _a.label) || m.ref) : '';
                                        })
                                            .join('')
                                        : ''] }))] }), jsxs(Box, { sx: { display: 'flex', alignItems: 'center', gap: 0.5 }, children: [canEdit && selection && selection.kind !== 'type' && (jsxs(Fragment, { children: [jsx(Tooltip, { title: selection.kind === 'section' ? 'Remove section' : 'Remove field', children: jsx("span", { children: jsx(IconButton, { "aria-label": selection.kind === 'section' ? 'Remove section' : 'Remove field', disabled: selection.kind === 'section' && draft.sections.length <= 1, onClick: function (e) { return setDeleteMenu(e.currentTarget); }, children: jsx(Icon, { children: jsx(DeleteRoundedIcon, {}) }) }) }) }), jsx(Menu, { anchorEl: deleteMenu, open: !!deleteMenu, onClose: function () { return setDeleteMenu(null); }, children: jsxs(Box, { sx: { px: 2, py: 1, maxWidth: 280 }, children: [jsxs(Typography, { variant: "body2", sx: { mb: 1 }, children: ["Remove ", selection.kind === 'section' ? 'this section and its field placements' : 'this field placement', " from this type? The library fields remain."] }), jsxs(Box, { sx: { display: 'flex', justifyContent: 'flex-end', gap: 1 }, children: [jsx(Button, { size: "small", onClick: function () { return setDeleteMenu(null); }, children: "Cancel" }), jsx(Button, { size: "small", color: "error", onClick: removeSelected, children: "Remove" })] })] }) }), jsx(Divider, { orientation: "vertical", flexItem: true, sx: { mx: 1 } })] })), jsx(Button, { variant: "outlined", onClick: function () { return setSelection(null); }, children: "Done" })] })] }), jsx(Box, { sx: { overflow: 'auto', flex: 1, px: 2.5, pb: 2 }, children: panel })] })) : null;
    var query = search.trim().toLowerCase();
    var pickerFields = model.fields
        .filter(function (f) { return !controlFilter || f.control === controlFilter; })
        .filter(function (f) { return !query || [f.id, baseId(f), f.label, f.description, getControlSpec(f.control).label].join(' ').toLowerCase().indexOf(query) >= 0; })
        .slice()
        .sort(function (a, b) { return (a.label || a.id).localeCompare(b.label || b.id); });
    var libraryControls = Array.from(new Set(model.fields.map(function (f) { return f.control; }))).sort(function (a, b) { return getControlSpec(a).label.localeCompare(getControlSpec(b).label); });
    var rawTypeIcon = (_f = (_e = window.craftercms) === null || _e === void 0 ? void 0 : _e.components) === null || _f === void 0 ? void 0 : _f.ItemTypeIcon;
    var ItemTypeIcon = (function () {
        var _a;
        var c = (_a = rawTypeIcon === null || rawTypeIcon === void 0 ? void 0 : rawTypeIcon.default) !== null && _a !== void 0 ? _a : rawTypeIcon;
        return typeof c === 'function' || (typeof c === 'object' && c !== null && '$typeof' in c) ? c : null;
    })();
    return (jsxs(Box, { ref: container, sx: { display: 'flex', flex: 1, minHeight: 0, bgcolor: 'background.default', position: 'relative' }, children: [jsx(Box, { sx: { flex: 1, minWidth: 0, overflow: 'auto', py: 2, px: { xs: 2, md: 3 } }, children: jsxs(Box, { sx: { maxWidth: 1200, mx: 'auto' }, children: [jsxs(Box, { sx: { display: 'flex', gap: 2, mb: 2, alignItems: 'flex-start' }, children: [jsx(Box, { sx: { width: { xs: 72, md: 120 }, height: { xs: 72, md: 100 }, flexShrink: 0, borderRadius: 1, bgcolor: 'action.hover', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'info.main', '& svg': { fontSize: 48 } }, children: ItemTypeIcon ? (jsx(React.Suspense, { fallback: null, children: jsx(Icon, { children: jsx(ArticleRoundedIcon, { fontSize: "inherit" }) }) })) : (jsx(Icon, { children: jsx(ArticleRoundedIcon, { fontSize: "inherit" }) })) }), jsxs(Box, { sx: { minWidth: 0 }, children: [jsx(Typography, { variant: "body2", color: "text.secondary", children: draft.id }), jsx(Typography, { variant: "h6", component: "h2", children: draft.label || (isNew ? 'New Content Type' : draft.id) }), jsx(Typography, { variant: "body2", color: "text.secondary", sx: { mb: 0.5 }, children: draft.description || '(no description)' }), jsx(Button, { size: "small", onClick: function () { return setSelection({ kind: 'type' }); }, children: "Properties" })] })] }), jsxs(Box, { sx: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }, children: [jsx(Box, { children: canEdit && (jsx(Button, { startIcon: jsx(Icon, { children: jsx(AddRoundedIcon, {}) }), onClick: function () {
                                            var index = draft.sections.length;
                                            update({ sections: __spreadArray(__spreadArray([], draft.sections, true), [{ title: 'Section ' + (index + 1), description: '', members: [] }], false) });
                                            setExpanded(function (e) {
                                                var _a;
                                                return (__assign(__assign({}, e), (_a = {}, _a[index] = true, _a)));
                                            });
                                            setSelection({ kind: 'section', section: index });
                                        }, children: "Add Section" })) }), jsxs(Box, { children: [jsx(Tooltip, { title: "Expand All", children: jsx(IconButton, { "aria-label": "Expand All", onClick: function () {
                                                    var next = {};
                                                    draft.sections.forEach(function (_, i) { return (next[i] = true); });
                                                    setExpanded(next);
                                                }, children: jsx(Icon, { children: jsx(UnfoldMoreRoundedIcon, {}) }) }) }), jsx(Tooltip, { title: "Collapse All", children: jsx(IconButton, { "aria-label": "Collapse All", onClick: function () {
                                                    var next = {};
                                                    draft.sections.forEach(function (_, i) { return (next[i] = false); });
                                                    setExpanded(next);
                                                }, children: jsx(Icon, { children: jsx(UnfoldLessRoundedIcon, {}) }) }) })] })] }), draft.sections.map(function (s, si) { return (jsxs(Accordion, __assign({ disableGutters: true, expanded: isExpanded(si), onChange: function (_, value) { return setExpanded(function (e) {
                                var _a;
                                return (__assign(__assign({}, e), (_a = {}, _a[si] = value, _a)));
                            }); }, sx: {
                                position: 'relative',
                                mb: 1,
                                '&:before': { display: 'none' },
                                outline: dropHint === 'section-' + si ? '2px dashed' : (selection === null || selection === void 0 ? void 0 : selection.kind) === 'section' && selection.section === si ? '1px solid' : undefined,
                                outlineColor: 'primary.main',
                                outlineOffset: -1
                            } }, dropProps(si, null, s.members.length, 'section-' + si), { children: [jsx(AccordionSummary, { expandIcon: jsx(Icon, { children: jsx(ExpandMoreRoundedIcon, {}) }), sx: { pl: 2 }, children: jsxs(Box, { sx: { pr: 8, minWidth: 0 }, children: [jsx(Typography, { children: s.title || 'Untitled section' }), s.description && (jsx(Typography, { variant: "body2", color: "text.secondary", children: s.description }))] }) }), jsx(Box, { sx: { position: 'absolute', top: 10, right: 48, zIndex: 1 }, children: jsx(Button, { size: "small", onClick: function () { return setSelection({ kind: 'section', section: si }); }, children: "Edit" }) }), jsxs(AccordionDetails, { children: [si === 0 && !allTop.has('file-name') && systemRow(draft.objectType === 'page' ? 'Page URL' : 'Component ID', 'file-name', false, 'File Name'), si === 0 && !allTop.has('internal-name') && systemRow('Internal Name', 'internal-name', true, 'Input'), s.members.map(function (m, mi) { return renderMember(m, si, [mi]); }), s.members.length === 0 && si !== 0 && (jsx(Typography, { variant: "body2", color: "text.secondary", sx: { py: 1 }, children: "No fields in this section." })), canEdit && jsx(Button, { onClick: function () { return openPicker(si); }, children: "Add Field" })] })] }), si)); }), jsx(Box, { sx: { display: 'flex', flexDirection: 'column', gap: 1, mt: 2 }, children: props.children })] }) }), panel && !narrow && (jsx(Box, { sx: { width: width >= 1200 ? '45%' : '48%', maxWidth: 620, flexShrink: 0, borderLeft: 1, borderColor: 'divider', minHeight: 0 }, children: panelContent })), panel && narrow && (jsx(Dialog, { open: true, onClose: function () { return setSelection(null); }, maxWidth: "md", fullWidth: true, PaperProps: { sx: { height: '80vh' } }, children: panelContent })), jsxs(Dialog, { open: !!picker, onClose: function () { return setPicker(null); }, maxWidth: "md", fullWidth: true, children: [jsxs(DialogTitle, { sx: { display: 'flex', alignItems: 'center', gap: 1 }, children: [jsx(Box, { sx: { flexGrow: 1 }, children: "Add Field from Library" }), canEdit && picker && (jsx(Button, { variant: "outlined", startIcon: jsx(Icon, { children: jsx(AddRoundedIcon, {}) }), onClick: function () {
                                    var target = picker;
                                    setPicker(null);
                                    props.onNewField(function (f) { return insert(target, f); });
                                }, children: "New field" }))] }), jsxs(DialogContent, { children: [jsxs(Box, { sx: { display: 'flex', gap: 1, pt: 1, mb: 2 }, children: [jsx(TextField, { autoFocus: true, fullWidth: true, size: "small", label: "Search library fields", value: search, onChange: function (e) { return setSearch(e.target.value); } }), jsxs(TextField, { select: true, size: "small", label: "Control", value: controlFilter, onChange: function (e) { return setControlFilter(e.target.value); }, sx: { minWidth: 190 }, InputLabelProps: { shrink: true }, SelectProps: { displayEmpty: true }, children: [jsx(MenuItem, { value: "", children: "All controls" }), libraryControls.map(function (c) { return (jsx(MenuItem, { value: c, children: getControlSpec(c).label }, c)); })] })] }), jsx(Box, { sx: { display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' }, gap: 0.5 }, children: picker &&
                                    pickerFields.map(function (f) {
                                        var reason = blocked(f, picker);
                                        return (jsxs(ListItemButton, { disabled: !!reason, onClick: function () { return insert(picker, f); }, draggable: !reason, sx: { borderRadius: 1 }, children: [jsx(ListItemIcon, { sx: { minWidth: 36 }, children: jsx(ControlIcon, { control: f.control }) }), jsx(ListItemText, { primary: jsxs("span", { children: [f.label || f.id, f.required ? ' *' : ''] }), secondary: baseId(f) + ' · ' + getControlSpec(f.control).label + (reason ? ' · ' + reason : '') })] }, f.id));
                                    }) }), pickerFields.length === 0 && (jsx(Typography, { variant: "body2", color: "text.secondary", sx: { py: 3, textAlign: 'center' }, children: "No library fields match. Create a new field to save it to the library and add it here." }))] }), jsx(DialogActions, { children: jsx(Button, { onClick: function () { return setPicker(null); }, children: "Cancel" }) })] })] }));
}

function withXmlId(f) {
    var unsuffixed = ['file-name', 'auto-filename', 'internal-name', 'disabled', 'page-nav-order', 'forcehttps', 'label'];
    return __assign(__assign({}, f), { xmlId: unsuffixed.includes(f.control) ? f.id : xmlIdOf(f) });
}
function invalidVariable(members) {
    for (var _i = 0, members_1 = members; _i < members_1.length; _i++) {
        var m = members_1[_i];
        var ov = m.overrides;
        if (!ov)
            continue;
        if (ov.xmlId != null && ov.xmlId !== '' && !/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(String(ov.xmlId)))
            return String(ov.xmlId);
        if (Array.isArray(ov.members)) {
            var nested = invalidVariable(ov.members);
            if (nested !== null)
                return nested;
        }
    }
    return null;
}
function emptyType() {
    return {
        id: '/page/',
        label: '',
        description: '',
        objectType: 'page',
        previewable: true,
        displayTemplate: '',
        quickCreate: false,
        quickCreatePath: '',
        mergeStrategy: 'inherit-levels',
        sections: [{ title: 'Content', description: '', members: [] }]
    };
}
function TypesView(props) {
    var _a, _b, _c, _d, _e, _f, _g;
    var siteId = props.siteId, model = props.model, canEdit = props.canEdit;
    var _h = React.useState((_c = (_a = props.openTypeId) !== null && _a !== void 0 ? _a : (_b = model.types[0]) === null || _b === void 0 ? void 0 : _b.id) !== null && _c !== void 0 ? _c : null), selected = _h[0], setSelected = _h[1];
    var _j = React.useState(null), draft = _j[0], setDraft = _j[1];
    var _k = React.useState(false), isNew = _k[0], setIsNew = _k[1];
    var _l = React.useState(null), editingField = _l[0], setEditingField = _l[1];
    var _m = React.useState({}), localFields = _m[0], setLocalFields = _m[1];
    var insertAfterCreate = React.useRef(null);
    var preserveDraft = React.useRef(null);
    var loadedKey = React.useRef(undefined);
    var _o = React.useState(null), impact = _o[0], setImpact = _o[1];
    var _p = React.useState(null), error = _p[0], setError = _p[1];
    var _q = React.useState(false), newField = _q[0], setNewField = _q[1];
    var _r = React.useState(null), xmlPreview = _r[0], setXmlPreview = _r[1];
    var _s = React.useState(null), pubStatus = _s[0], setPubStatus = _s[1];
    React.useEffect(function () { apiGet(siteId, { action: 'publish-status' }).subscribe({ next: function (r) { return setPubStatus(r); }, error: function () { } }); }, [siteId, model]);
    React.useEffect(function () {
        if (props.openTypeId) {
            setIsNew(false);
            setSelected(props.openTypeId);
        }
    }, [props.openTypeId]);
    React.useEffect(function () {
        if (isNew)
            return;
        var current = model.types.find(function (x) { return x.id === selected; });
        var preserve = preserveDraft.current;
        preserveDraft.current = null;
        if (preserve && preserve.key === selected && loadedKey.current === selected && current) {
            setDraft(function (d) { return (d ? __assign(__assign({}, d), { version: current.version }) : d); });
            setImpact(null);
            return;
        }
        loadedKey.current = selected;
        setDraft(current ? JSON.parse(JSON.stringify(current)) : null);
        setImpact(null);
        setError(null);
    }, [selected, model, isNew]);
    React.useEffect(function () {
        setLocalFields({});
    }, [model]);
    var effectiveModel = React.useMemo(function () {
        var local = Object.keys(localFields);
        if (!local.length)
            return model;
        var existing = new Set(model.fields.map(function (f) { return f.id; }));
        return __assign(__assign({}, model), { fields: __spreadArray(__spreadArray([], model.fields.map(function (f) { var _a; return (_a = localFields[f.id]) !== null && _a !== void 0 ? _a : f; }), true), local.filter(function (id) { return !existing.has(id); }).map(function (id) { return localFields[id]; }), true) });
    }, [model, localFields]);
    var refreshLibrary = function (f) {
        setLocalFields(function (xs) {
            var _a;
            return (__assign(__assign({}, xs), (_a = {}, _a[f.id] = withXmlId(f), _a)));
        });
        preserveDraft.current = { key: selected };
        props.reload();
    };
    var update = function (patch) {
        setDraft(function (d) { return (d ? __assign(__assign({}, d), patch) : d); });
        setImpact(null);
    };
    var submit = function (confirm) {
        if (!draft)
            return;
        setError(null);
        var invalid = invalidVariable(draft.sections.flatMap(function (s) { return s.members; }));
        if (invalid !== null) {
            setError('Variable name "' + invalid + '" is not a valid XML element name.');
            return;
        }
        apiPost(siteId, { action: 'save', kind: 'type', item: draft, confirm: confirm }).subscribe({
            next: function (r) {
                var _a, _b;
                if (r.saved) {
                    var regen = ((_a = r.regenerated) !== null && _a !== void 0 ? _a : []).filter(function (x) { return x.written; }).map(function (x) { return x.typeId; });
                    var skipped = ((_b = r.regenerated) !== null && _b !== void 0 ? _b : []).filter(function (x) { return x.unmanaged; }).map(function (x) { return x.typeId; });
                    props.notify("Saved type ".concat(draft.id).concat(regen.length ? ". Generated ".concat(regen.join(', ')) : '').concat(skipped.length ? ". Left unmanaged ".concat(skipped.join(', '), " unchanged") : ''), skipped.length ? 'info' : 'success');
                    preserveDraft.current = null;
                    setIsNew(false);
                    setSelected(draft.id);
                    setImpact(null);
                    props.reload();
                }
                else {
                    setImpact(r);
                }
            },
            error: function (e) {
                var body = errorBody(e);
                if (body && body.impact)
                    setImpact(body);
                setError(errorMessage(e));
            }
        });
    };
    var previewXml = function () {
        if (!draft)
            return;
        apiGet(siteId, { action: 'generate', type: draft.id }).subscribe({
            next: function (r) { var _a, _b, _c; return setXmlPreview((_c = (_b = (_a = r.results) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.xml) !== null && _c !== void 0 ? _c : 'No preview'); },
            error: function (e) { return props.notify(errorMessage(e), 'error'); }
        });
    };
    var regenerate = function () {
        if (!draft)
            return;
        apiPost(siteId, { action: 'generate', types: [draft.id] }).subscribe({
            next: function (r) {
                var _a, _b;
                var x = (_a = r.results) === null || _a === void 0 ? void 0 : _a[0];
                props.notify((x === null || x === void 0 ? void 0 : x.written) ? "Generated ".concat(x.path) : (_b = x === null || x === void 0 ? void 0 : x.message) !== null && _b !== void 0 ? _b : ((x === null || x === void 0 ? void 0 : x.unchanged) ? 'Already up to date' : 'Not generated'), (x === null || x === void 0 ? void 0 : x.written) ? 'success' : 'info');
                props.reload();
            },
            error: function (e) { return props.notify(errorMessage(e), 'error'); }
        });
    };
    var typeIssues = draft ? (_f = (_e = (_d = model.validation.types) === null || _d === void 0 ? void 0 : _d[draft.id]) === null || _e === void 0 ? void 0 : _e.issues) !== null && _f !== void 0 ? _f : [] : [];
    var gen = draft ? (_g = model.generated) === null || _g === void 0 ? void 0 : _g[draft.id] : undefined;
    return (jsxs(Box, { sx: { display: 'flex', gap: '12px', alignItems: 'stretch', height: 'calc(100vh - 150px)', minHeight: 580 }, children: [jsxs(Paper, { variant: "outlined", sx: { width: 200, flexShrink: 0, overflow: 'auto' }, children: [jsxs(Box, { sx: { p: '8px', display: 'flex', alignItems: 'center', gap: '8px' }, children: [jsx(Typography, { variant: "subtitle2", sx: { flexGrow: 1 }, children: "Types" }), canEdit && (jsx(Button, { size: "small", onClick: function () {
                                    setIsNew(true);
                                    setSelected(null);
                                    setDraft(emptyType());
                                    setImpact(null);
                                }, children: "New" }))] }), jsxs(List, { dense: true, children: [model.types.map(function (t) {
                                var _a, _b, _c, _d;
                                var ok = (_c = (_b = (_a = model.validation.types) === null || _a === void 0 ? void 0 : _a[t.id]) === null || _b === void 0 ? void 0 : _b.ok) !== null && _c !== void 0 ? _c : true;
                                var g = (_d = model.generated) === null || _d === void 0 ? void 0 : _d[t.id];
                                return (jsx(ListItemButton, { selected: !isNew && t.id === selected, onClick: function () {
                                        setIsNew(false);
                                        setSelected(t.id);
                                    }, children: jsx(ListItemText, { primary: jsxs(Box, { sx: { display: 'flex', alignItems: 'center', gap: '6px' }, children: [jsx("span", { children: t.label || t.id }), !ok && jsx(Chip, { size: "small", color: "error", label: "errors" }), g && !g.upToDate && jsx(Chip, { size: "small", color: "warning", label: g.exists ? 'outdated' : 'not generated' })] }), secondary: jsxs(Box, { component: "span", sx: { display: 'flex', flexDirection: 'column', gap: '3px' }, children: [jsx("span", { children: t.id }), (function () {
                                                    var _a;
                                                    var st = (_a = pubStatus === null || pubStatus === void 0 ? void 0 : pubStatus.types) === null || _a === void 0 ? void 0 : _a.find(function (x) { return x.typeId === t.id; });
                                                    if (!st)
                                                        return null;
                                                    var m = st.projects.filter(function (p) { return p.kind === 'managed'; }).length;
                                                    var uList = st.projects.filter(function (p) { return p.kind === 'unmanaged'; });
                                                    var sList = st.projects.filter(function (p) { return p.kind === 'source'; });
                                                    var d = st.projects.filter(function (p) { return p.state === 'drifted'; }).length;
                                                    return (jsxs(Box, { component: "span", sx: { display: 'inline-flex', gap: '4px', flexWrap: 'wrap' }, children: [sList.length > 0 && (jsx(Tooltip, { title: 'Import source: ' + sList.map(function (p) { return p.siteName || p.siteId; }).join(', '), children: jsx(Chip, { size: "small", variant: "outlined", label: "Source" }) })), m > 0 && jsx(Chip, { size: "small", color: "success", variant: "outlined", label: "".concat(m, " managed") }), d > 0 && jsx(Chip, { size: "small", color: "error", label: "".concat(d, " drifted") }), uList.length > 0 && (jsx(Tooltip, { title: 'Unmanaged in: ' + uList.map(function (p) { return p.siteName || p.siteId; }).join(', '), children: jsx(Chip, { size: "small", color: "info", variant: "outlined", label: "".concat(uList.length, " unmanaged") }) }))] }));
                                                })()] }) }) }, t.id));
                            }), model.types.length === 0 && (jsx(Typography, { variant: "body2", color: "text.secondary", sx: { p: '12px' }, children: "No types yet." }))] })] }), !draft && (jsx(Typography, { variant: "body2", color: "text.secondary", children: "Select a type or create one." })), draft && (jsxs(Box, { sx: { flexGrow: 1, display: 'flex', flexDirection: 'column', minWidth: 0, border: 1, borderColor: 'divider', borderRadius: 1, overflow: 'hidden' }, children: [jsxs(Box, { sx: { px: 1.5, py: 1, display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', bgcolor: 'background.paper', borderBottom: 1, borderColor: 'divider' }, children: [jsx(Typography, { variant: "h5", component: "h2", noWrap: true, children: isNew ? 'New Content Type' : "Edit Content Type \u00B7 ".concat(draft.label || draft.id) }), gen && jsx(Chip, { size: "small", color: gen.upToDate ? 'success' : 'warning', label: gen.upToDate ? 'Generated and up to date' : gen.exists ? 'Generated file is outdated' : 'Not generated yet' }), jsx(Box, { sx: { flexGrow: 1 } }), !isNew && jsx(Button, { size: "small", onClick: previewXml, children: "View XML" }), !isNew && canEdit && jsx(Button, { size: "small", onClick: regenerate, children: "Regenerate" }), canEdit && !impact && (jsx(Button, { variant: "contained", size: "small", onClick: function () { return submit(false); }, children: "Save" })), canEdit && impact && !(impact.newErrors && impact.newErrors.length) && (jsx(Button, { variant: "contained", size: "small", onClick: function () { return submit(true); }, children: "Confirm save" }))] }), jsx(ErrorBoundary, { name: "Content Type Builder", children: jsxs(TypeBuilder, { draft: draft, model: effectiveModel, canEdit: canEdit, isNew: isNew, update: update, onNewField: function (insert) {
                                insertAfterCreate.current = insert;
                                setEditingField(null);
                                setNewField(true);
                            }, onEditField: function (f) { return setEditingField(f); }, children: [typeIssues.length > 0 &&
                                    typeIssues.map(function (i, k) { return (jsxs(Alert, { severity: i.level === 'error' ? 'error' : 'warning', children: [i.message, i.paths && i.paths.length > 1 && (jsx(Box, { component: "ul", sx: { m: 0, pl: '18px' }, children: i.paths.map(function (p, x) { return (jsx("li", { children: p.join(' › ') }, x)); }) }))] }, k)); }), error && jsx(Alert, { severity: "error", children: error }), impact && jsx(ImpactSummary, { result: impact }), !isNew && (function () {
                                    var _a, _b;
                                    var st = (_a = pubStatus === null || pubStatus === void 0 ? void 0 : pubStatus.types) === null || _a === void 0 ? void 0 : _a.find(function (x) { return x.typeId === draft.id; });
                                    var rows = ((_b = st === null || st === void 0 ? void 0 : st.projects) !== null && _b !== void 0 ? _b : []).filter(function (p) { return p.kind !== 'absent'; });
                                    return (jsxs(Paper, { variant: "outlined", sx: { p: 2, mt: 1 }, children: [jsx(Typography, { variant: "subtitle2", sx: { mb: 1 }, children: "Where published" }), rows.length === 0 ? (jsx(Typography, { variant: "body2", color: "text.secondary", children: "Not present in any other accessible project." })) : (jsxs(Table, { size: "small", children: [jsx(TableHead, { children: jsxs(TableRow, { children: [jsx(TableCell, { children: "Project" }), jsx(TableCell, { children: "Status" })] }) }), jsx(TableBody, { children: rows.map(function (p) { return (jsxs(TableRow, { children: [jsxs(TableCell, { children: [p.siteName || p.siteId, ' ', jsxs(Typography, { component: "span", variant: "caption", color: "text.secondary", children: ["(", p.siteId, ")"] })] }), jsx(TableCell, { children: projectStatusChip(p) })] }, p.siteId)); }) })] }))] }));
                                })()] }, isNew ? 'new' : selected !== null && selected !== void 0 ? selected : '') }, isNew ? 'new' : selected !== null && selected !== void 0 ? selected : '')] })), editingField && (jsx(FieldEditorDialog, { siteId: siteId, model: effectiveModel, field: editingField, isNew: false, canEdit: canEdit, onClose: function () { return setEditingField(null); }, onSaved: function (f) {
                    setEditingField(null);
                    refreshLibrary(f);
                    props.notify('Saved library field ' + f.id, 'success');
                } })), newField && (jsx(FieldEditorDialog, { siteId: siteId, model: model, field: null, isNew: true, canEdit: canEdit, onClose: function () {
                    insertAfterCreate.current = null;
                    setNewField(false);
                }, onSaved: function (f) {
                    setNewField(false);
                    var created = withXmlId(f);
                    refreshLibrary(created);
                    var insert = insertAfterCreate.current;
                    insertAfterCreate.current = null;
                    if (insert)
                        insert(created);
                    props.notify('Created field ' + f.id + ' in the library', 'success');
                } })), xmlPreview !== null && (jsxs(Dialog, { open: true, onClose: function () { return setXmlPreview(null); }, maxWidth: "md", fullWidth: true, children: [jsx(DialogTitle, { children: "Generated form-definition.xml" }), jsx(DialogContent, { dividers: true, children: jsx(DiffView, { lines: xmlPreview.split('\n').map(function (text) { return ({ op: ' ', text: text }); }) }) }), jsx(DialogActions, { children: jsx(Button, { onClick: function () { return setXmlPreview(null); }, children: "Close" }) })] }))] }));
}

function cc(names) {
  if (typeof names === "string" || typeof names === "number") return "" + names

  let out = "";

  if (Array.isArray(names)) {
    for (let i = 0, tmp; i < names.length; i++) {
      if ((tmp = cc(names[i])) !== "") {
        out += (out && " ") + tmp;
      }
    }
  } else {
    for (let k in names) {
      if (names[k]) out += (out && " ") + k;
    }
  }

  return out
}

// https://d3js.org/d3-dispatch/ v3.0.2 Copyright 2010-2026 Mike Bostock
var noop = {value: () => {}};

function dispatch() {
  for (var i = 0, n = arguments.length, _ = {}, t; i < n; ++i) {
    if (!(t = arguments[i] + "") || (t in _) || /[\s.]/.test(t)) throw new Error("illegal type: " + t);
    _[t] = [];
  }
  return new Dispatch(_);
}

function Dispatch(_) {
  this._ = _;
}

function parseTypenames$1(typenames, types) {
  return typenames.trim().split(/^|\s+/).map(function(t) {
    var name = "", i = t.indexOf(".");
    if (i >= 0) name = t.slice(i + 1), t = t.slice(0, i);
    if (t && !types.hasOwnProperty(t)) throw new Error("unknown type: " + t);
    return {type: t, name: name};
  });
}

Dispatch.prototype = dispatch.prototype = {
  constructor: Dispatch,
  on: function(typename, callback) {
    var _ = this._,
        T = parseTypenames$1(typename + "", _),
        t,
        i = -1,
        n = T.length;

    // If no callback was specified, return the callback of the given type and name.
    if (arguments.length < 2) {
      while (++i < n) if ((t = (typename = T[i]).type) && (t = get$1(_[t], typename.name))) return t;
      return;
    }

    // If a type was specified, set the callback for the given type and name.
    // Otherwise, if a null callback was specified, remove callbacks of the given name.
    if (callback != null && typeof callback !== "function") throw new Error("invalid callback: " + callback);
    while (++i < n) {
      if (t = (typename = T[i]).type) _[t] = set$1(_[t], typename.name, callback);
      else if (callback == null) for (t in _) _[t] = set$1(_[t], typename.name, null);
    }

    return this;
  },
  copy: function() {
    var copy = {}, _ = this._;
    for (var t in _) copy[t] = _[t].slice();
    return new Dispatch(copy);
  },
  call: function(type, that) {
    if ((n = arguments.length - 2) > 0) for (var args = new Array(n), i = 0, n, t; i < n; ++i) args[i] = arguments[i + 2];
    if (!this._.hasOwnProperty(type)) throw new Error("unknown type: " + type);
    for (t = this._[type], i = 0, n = t.length; i < n; ++i) t[i].value.apply(that, args);
  },
  apply: function(type, that, args) {
    if (!this._.hasOwnProperty(type)) throw new Error("unknown type: " + type);
    for (var t = this._[type], i = 0, n = t.length; i < n; ++i) t[i].value.apply(that, args);
  }
};

function get$1(type, name) {
  for (var i = 0, n = type.length, c; i < n; ++i) {
    if ((c = type[i]).name === name) {
      return c.value;
    }
  }
}

function set$1(type, name, callback) {
  for (var i = 0, n = type.length; i < n; ++i) {
    if (type[i].name === name) {
      type[i] = noop, type = type.slice(0, i).concat(type.slice(i + 1));
      break;
    }
  }
  if (callback != null) type.push({name: name, value: callback});
  return type;
}

// https://d3js.org/d3-selection/ v3.0.1 Copyright 2010-2026 Mike Bostock
var xhtml = "http://www.w3.org/1999/xhtml";

var namespaces = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: xhtml,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};

function namespace(name) {
  var prefix = name += "", i = prefix.indexOf(":");
  if (i >= 0 && (prefix = name.slice(0, i)) !== "xmlns") name = name.slice(i + 1);
  return namespaces.hasOwnProperty(prefix) ? {space: namespaces[prefix], local: name} : name; // eslint-disable-line no-prototype-builtins
}

function creatorInherit(name) {
  return function() {
    var document = this.ownerDocument,
        uri = this.namespaceURI;
    return uri === xhtml && document.documentElement.namespaceURI === xhtml
        ? document.createElement(name)
        : document.createElementNS(uri, name);
  };
}

function creatorFixed(fullname) {
  return function() {
    return this.ownerDocument.createElementNS(fullname.space, fullname.local);
  };
}

function creator(name) {
  var fullname = namespace(name);
  return (fullname.local
      ? creatorFixed
      : creatorInherit)(fullname);
}

function none() {}

function selector(selector) {
  return selector == null ? none : function() {
    return this.querySelector(selector);
  };
}

function selection_select(select) {
  if (typeof select !== "function") select = selector(select);

  for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, subgroup = subgroups[j] = new Array(n), node, subnode, i = 0; i < n; ++i) {
      if ((node = group[i]) && (subnode = select.call(node, node.__data__, i, group))) {
        if ("__data__" in node) subnode.__data__ = node.__data__;
        subgroup[i] = subnode;
      }
    }
  }

  return new Selection$1(subgroups, this._parents);
}

// Given something array like (or null), returns something that is strictly an
// array. This is used to ensure that array-like objects passed to d3.selectAll
// or selection.selectAll are converted into proper arrays when creating a
// selection; we don’t ever want to create a selection backed by a live
// HTMLCollection or NodeList. However, note that selection.selectAll will use a
// static NodeList as a group, since it safely derived from querySelectorAll.
function array(x) {
  return x == null ? [] : Array.isArray(x) ? x : Array.from(x);
}

function empty() {
  return [];
}

function selectorAll(selector) {
  return selector == null ? empty : function() {
    return this.querySelectorAll(selector);
  };
}

function arrayAll(select) {
  return function() {
    return array(select.apply(this, arguments));
  };
}

function selection_selectAll(select) {
  if (typeof select === "function") select = arrayAll(select);
  else select = selectorAll(select);

  for (var groups = this._groups, m = groups.length, subgroups = [], parents = [], j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) {
      if (node = group[i]) {
        subgroups.push(select.call(node, node.__data__, i, group));
        parents.push(node);
      }
    }
  }

  return new Selection$1(subgroups, parents);
}

function matcher(selector) {
  return function() {
    return this.matches(selector);
  };
}

function childMatcher(selector) {
  return function(node) {
    return node.matches(selector);
  };
}

var find = Array.prototype.find;

function childFind(match) {
  return function() {
    return find.call(this.children, match);
  };
}

function childFirst() {
  return this.firstElementChild;
}

function selection_selectChild(match) {
  return this.select(match == null ? childFirst
      : childFind(typeof match === "function" ? match : childMatcher(match)));
}

var filter = Array.prototype.filter;

function children() {
  return Array.from(this.children);
}

function childrenFilter(match) {
  return function() {
    return filter.call(this.children, match);
  };
}

function selection_selectChildren(match) {
  return this.selectAll(match == null ? children
      : childrenFilter(typeof match === "function" ? match : childMatcher(match)));
}

function selection_filter(match) {
  if (typeof match !== "function") match = matcher(match);

  for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, subgroup = subgroups[j] = [], node, i = 0; i < n; ++i) {
      if ((node = group[i]) && match.call(node, node.__data__, i, group)) {
        subgroup.push(node);
      }
    }
  }

  return new Selection$1(subgroups, this._parents);
}

function sparse(update) {
  return new Array(update.length);
}

function selection_enter() {
  return new Selection$1(this._enter || this._groups.map(sparse), this._parents);
}

function EnterNode(parent, datum) {
  this.ownerDocument = parent.ownerDocument;
  this.namespaceURI = parent.namespaceURI;
  this._next = null;
  this._parent = parent;
  this.__data__ = datum;
}

EnterNode.prototype = {
  constructor: EnterNode,
  appendChild: function(child) { return this._parent.insertBefore(child, this._next); },
  insertBefore: function(child, next) { return this._parent.insertBefore(child, next); },
  querySelector: function(selector) { return this._parent.querySelector(selector); },
  querySelectorAll: function(selector) { return this._parent.querySelectorAll(selector); }
};

function constant$3(x) {
  return function() {
    return x;
  };
}

function bindIndex(parent, group, enter, update, exit, data) {
  var i = 0,
      node,
      groupLength = group.length,
      dataLength = data.length;

  // Put any non-null nodes that fit into update.
  // Put any null nodes into enter.
  // Put any remaining data into enter.
  for (; i < dataLength; ++i) {
    if (node = group[i]) {
      node.__data__ = data[i];
      update[i] = node;
    } else {
      enter[i] = new EnterNode(parent, data[i]);
    }
  }

  // Put any non-null nodes that don’t fit into exit.
  for (; i < groupLength; ++i) {
    if (node = group[i]) {
      exit[i] = node;
    }
  }
}

function bindKey(parent, group, enter, update, exit, data, key) {
  var i,
      node,
      nodeByKeyValue = new Map,
      groupLength = group.length,
      dataLength = data.length,
      keyValues = new Array(groupLength),
      keyValue;

  // Compute the key for each node.
  // If multiple nodes have the same key, the duplicates are added to exit.
  for (i = 0; i < groupLength; ++i) {
    if (node = group[i]) {
      keyValues[i] = keyValue = key.call(node, node.__data__, i, group) + "";
      if (nodeByKeyValue.has(keyValue)) {
        exit[i] = node;
      } else {
        nodeByKeyValue.set(keyValue, node);
      }
    }
  }

  // Compute the key for each datum.
  // If there a node associated with this key, join and add it to update.
  // If there is not (or the key is a duplicate), add it to enter.
  for (i = 0; i < dataLength; ++i) {
    keyValue = key.call(parent, data[i], i, data) + "";
    if (node = nodeByKeyValue.get(keyValue)) {
      update[i] = node;
      node.__data__ = data[i];
      nodeByKeyValue.delete(keyValue);
    } else {
      enter[i] = new EnterNode(parent, data[i]);
    }
  }

  // Add any remaining nodes that were not bound to data to exit.
  for (i = 0; i < groupLength; ++i) {
    if ((node = group[i]) && (nodeByKeyValue.get(keyValues[i]) === node)) {
      exit[i] = node;
    }
  }
}

function datum(node) {
  return node.__data__;
}

function selection_data(value, key) {
  if (!arguments.length) return Array.from(this, datum);

  var bind = key ? bindKey : bindIndex,
      parents = this._parents,
      groups = this._groups;

  if (typeof value !== "function") value = constant$3(value);

  for (var m = groups.length, update = new Array(m), enter = new Array(m), exit = new Array(m), j = 0; j < m; ++j) {
    var parent = parents[j],
        group = groups[j],
        groupLength = group.length,
        data = arraylike(value.call(parent, parent && parent.__data__, j, parents)),
        dataLength = data.length,
        enterGroup = enter[j] = new Array(dataLength),
        updateGroup = update[j] = new Array(dataLength),
        exitGroup = exit[j] = new Array(groupLength);

    bind(parent, group, enterGroup, updateGroup, exitGroup, data, key);

    // Now connect the enter nodes to their following update node, such that
    // appendChild can insert the materialized enter node before this node,
    // rather than at the end of the parent node.
    for (var i0 = 0, i1 = 0, previous, next; i0 < dataLength; ++i0) {
      if (previous = enterGroup[i0]) {
        if (i0 >= i1) i1 = i0 + 1;
        while (!(next = updateGroup[i1]) && ++i1 < dataLength);
        previous._next = next || null;
      }
    }
  }

  update = new Selection$1(update, parents);
  update._enter = enter;
  update._exit = exit;
  return update;
}

// Given some data, this returns an array-like view of it: an object that
// exposes a length property and allows numeric indexing. Note that unlike
// selectAll, this isn’t worried about “live” collections because the resulting
// array will only be used briefly while data is being bound. (It is possible to
// cause the data to change while iterating by using a key function, but please
// don’t; we’d rather avoid a gratuitous copy.)
function arraylike(data) {
  return typeof data === "object" && "length" in data
    ? data // Array, TypedArray, NodeList, array-like
    : Array.from(data); // Map, Set, iterable, string, or anything else
}

function selection_exit() {
  return new Selection$1(this._exit || this._groups.map(sparse), this._parents);
}

function selection_join(onenter, onupdate, onexit) {
  var enter = this.enter(), update = this, exit = this.exit();
  if (typeof onenter === "function") {
    enter = onenter(enter);
    if (enter) enter = enter.selection();
  } else {
    enter = enter.append(onenter + "");
  }
  if (onupdate != null) {
    update = onupdate(update);
    if (update) update = update.selection();
  }
  if (onexit == null) exit.remove(); else onexit(exit);
  return enter && update ? enter.merge(update).order() : update;
}

function selection_merge(context) {
  var selection = context.selection ? context.selection() : context;

  for (var groups0 = this._groups, groups1 = selection._groups, m0 = groups0.length, m1 = groups1.length, m = Math.min(m0, m1), merges = new Array(m0), j = 0; j < m; ++j) {
    for (var group0 = groups0[j], group1 = groups1[j], n = group0.length, merge = merges[j] = new Array(n), node, i = 0; i < n; ++i) {
      if (node = group0[i] || group1[i]) {
        merge[i] = node;
      }
    }
  }

  for (; j < m0; ++j) {
    merges[j] = groups0[j];
  }

  return new Selection$1(merges, this._parents);
}

function selection_order() {

  for (var groups = this._groups, j = -1, m = groups.length; ++j < m;) {
    for (var group = groups[j], i = group.length - 1, next = group[i], node; --i >= 0;) {
      if (node = group[i]) {
        if (next && node.compareDocumentPosition(next) ^ 4) next.parentNode.insertBefore(node, next);
        next = node;
      }
    }
  }

  return this;
}

function selection_sort(compare) {
  if (!compare) compare = ascending;

  function compareNode(a, b) {
    return a && b ? compare(a.__data__, b.__data__) : !a - !b;
  }

  for (var groups = this._groups, m = groups.length, sortgroups = new Array(m), j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, sortgroup = sortgroups[j] = new Array(n), node, i = 0; i < n; ++i) {
      if (node = group[i]) {
        sortgroup[i] = node;
      }
    }
    sortgroup.sort(compareNode);
  }

  return new Selection$1(sortgroups, this._parents).order();
}

function ascending(a, b) {
  return a < b ? -1 : a > b ? 1 : a >= b ? 0 : NaN;
}

function selection_call() {
  var callback = arguments[0];
  arguments[0] = this;
  callback.apply(null, arguments);
  return this;
}

function selection_nodes() {
  return Array.from(this);
}

function selection_node() {

  for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) {
    for (var group = groups[j], i = 0, n = group.length; i < n; ++i) {
      var node = group[i];
      if (node) return node;
    }
  }

  return null;
}

function selection_size() {
  let size = 0;
  for (const node of this) ++size; // eslint-disable-line no-unused-vars
  return size;
}

function selection_empty() {
  return !this.node();
}

function selection_each(callback) {

  for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) {
    for (var group = groups[j], i = 0, n = group.length, node; i < n; ++i) {
      if (node = group[i]) callback.call(node, node.__data__, i, group);
    }
  }

  return this;
}

function attrRemove$1(name) {
  return function() {
    this.removeAttribute(name);
  };
}

function attrRemoveNS$1(fullname) {
  return function() {
    this.removeAttributeNS(fullname.space, fullname.local);
  };
}

function attrConstant$1(name, value) {
  return function() {
    this.setAttribute(name, value);
  };
}

function attrConstantNS$1(fullname, value) {
  return function() {
    this.setAttributeNS(fullname.space, fullname.local, value);
  };
}

function attrFunction$1(name, value) {
  return function() {
    var v = value.apply(this, arguments);
    if (v == null) this.removeAttribute(name);
    else this.setAttribute(name, v);
  };
}

function attrFunctionNS$1(fullname, value) {
  return function() {
    var v = value.apply(this, arguments);
    if (v == null) this.removeAttributeNS(fullname.space, fullname.local);
    else this.setAttributeNS(fullname.space, fullname.local, v);
  };
}

function selection_attr(name, value) {
  var fullname = namespace(name);

  if (arguments.length < 2) {
    var node = this.node();
    return fullname.local
        ? node.getAttributeNS(fullname.space, fullname.local)
        : node.getAttribute(fullname);
  }

  return this.each((value == null
      ? (fullname.local ? attrRemoveNS$1 : attrRemove$1) : (typeof value === "function"
      ? (fullname.local ? attrFunctionNS$1 : attrFunction$1)
      : (fullname.local ? attrConstantNS$1 : attrConstant$1)))(fullname, value));
}

function defaultView(node) {
  return (node.ownerDocument && node.ownerDocument.defaultView) // node is a Node
      || (node.document && node) // node is a Window
      || node.defaultView; // node is a Document
}

function styleRemove$1(name) {
  return function() {
    this.style.removeProperty(name);
  };
}

function styleConstant$1(name, value, priority) {
  return function() {
    this.style.setProperty(name, value, priority);
  };
}

function styleFunction$1(name, value, priority) {
  return function() {
    var v = value.apply(this, arguments);
    if (v == null) this.style.removeProperty(name);
    else this.style.setProperty(name, v, priority);
  };
}

function selection_style(name, value, priority) {
  return arguments.length > 1
      ? this.each((value == null
            ? styleRemove$1 : typeof value === "function"
            ? styleFunction$1
            : styleConstant$1)(name, value, priority == null ? "" : priority))
      : styleValue(this.node(), name);
}

function styleValue(node, name) {
  return node.style.getPropertyValue(name)
      || defaultView(node).getComputedStyle(node, null).getPropertyValue(name);
}

function propertyRemove(name) {
  return function() {
    delete this[name];
  };
}

function propertyConstant(name, value) {
  return function() {
    this[name] = value;
  };
}

function propertyFunction(name, value) {
  return function() {
    var v = value.apply(this, arguments);
    if (v == null) delete this[name];
    else this[name] = v;
  };
}

function selection_property(name, value) {
  return arguments.length > 1
      ? this.each((value == null
          ? propertyRemove : typeof value === "function"
          ? propertyFunction
          : propertyConstant)(name, value))
      : this.node()[name];
}

function classArray(string) {
  return string.trim().split(/^|\s+/);
}

function classList(node) {
  return node.classList || new ClassList(node);
}

function ClassList(node) {
  this._node = node;
  this._names = classArray(node.getAttribute("class") || "");
}

ClassList.prototype = {
  add: function(name) {
    var i = this._names.indexOf(name);
    if (i < 0) {
      this._names.push(name);
      this._node.setAttribute("class", this._names.join(" "));
    }
  },
  remove: function(name) {
    var i = this._names.indexOf(name);
    if (i >= 0) {
      this._names.splice(i, 1);
      this._node.setAttribute("class", this._names.join(" "));
    }
  },
  contains: function(name) {
    return this._names.indexOf(name) >= 0;
  }
};

function classedAdd(node, names) {
  var list = classList(node), i = -1, n = names.length;
  while (++i < n) list.add(names[i]);
}

function classedRemove(node, names) {
  var list = classList(node), i = -1, n = names.length;
  while (++i < n) list.remove(names[i]);
}

function classedTrue(names) {
  return function() {
    classedAdd(this, names);
  };
}

function classedFalse(names) {
  return function() {
    classedRemove(this, names);
  };
}

function classedFunction(names, value) {
  return function() {
    (value.apply(this, arguments) ? classedAdd : classedRemove)(this, names);
  };
}

function selection_classed(name, value) {
  var names = classArray(name + "");

  if (arguments.length < 2) {
    var list = classList(this.node()), i = -1, n = names.length;
    while (++i < n) if (!list.contains(names[i])) return false;
    return true;
  }

  return this.each((typeof value === "function"
      ? classedFunction : value
      ? classedTrue
      : classedFalse)(names, value));
}

function textRemove() {
  this.textContent = "";
}

function textConstant$1(value) {
  return function() {
    this.textContent = value;
  };
}

function textFunction$1(value) {
  return function() {
    var v = value.apply(this, arguments);
    this.textContent = v == null ? "" : v;
  };
}

function selection_text(value) {
  return arguments.length
      ? this.each(value == null
          ? textRemove : (typeof value === "function"
          ? textFunction$1
          : textConstant$1)(value))
      : this.node().textContent;
}

function htmlRemove() {
  this.innerHTML = "";
}

function htmlConstant(value) {
  return function() {
    this.innerHTML = value;
  };
}

function htmlFunction(value) {
  return function() {
    var v = value.apply(this, arguments);
    this.innerHTML = v == null ? "" : v;
  };
}

function selection_html(value) {
  return arguments.length
      ? this.each(value == null
          ? htmlRemove : (typeof value === "function"
          ? htmlFunction
          : htmlConstant)(value))
      : this.node().innerHTML;
}

function raise() {
  if (this.nextSibling) this.parentNode.appendChild(this);
}

function selection_raise() {
  return this.each(raise);
}

function lower() {
  if (this.previousSibling) this.parentNode.insertBefore(this, this.parentNode.firstChild);
}

function selection_lower() {
  return this.each(lower);
}

function selection_append(name) {
  var create = typeof name === "function" ? name : creator(name);
  return this.select(function() {
    return this.appendChild(create.apply(this, arguments));
  });
}

function constantNull() {
  return null;
}

function selection_insert(name, before) {
  var create = typeof name === "function" ? name : creator(name),
      select = before == null ? constantNull : typeof before === "function" ? before : selector(before);
  return this.select(function() {
    return this.insertBefore(create.apply(this, arguments), select.apply(this, arguments) || null);
  });
}

function remove() {
  var parent = this.parentNode;
  if (parent) parent.removeChild(this);
}

function selection_remove() {
  return this.each(remove);
}

function selection_cloneShallow() {
  var clone = this.cloneNode(false), parent = this.parentNode;
  return parent ? parent.insertBefore(clone, this.nextSibling) : clone;
}

function selection_cloneDeep() {
  var clone = this.cloneNode(true), parent = this.parentNode;
  return parent ? parent.insertBefore(clone, this.nextSibling) : clone;
}

function selection_clone(deep) {
  return this.select(deep ? selection_cloneDeep : selection_cloneShallow);
}

function selection_datum(value) {
  return arguments.length
      ? this.property("__data__", value)
      : this.node().__data__;
}

function contextListener(listener) {
  return function(event) {
    listener.call(this, event, this.__data__);
  };
}

function parseTypenames(typenames) {
  return typenames.trim().split(/^|\s+/).map(function(t) {
    var name = "", i = t.indexOf(".");
    if (i >= 0) name = t.slice(i + 1), t = t.slice(0, i);
    return {type: t, name: name};
  });
}

function onRemove(typename) {
  return function() {
    var on = this.__on;
    if (!on) return;
    for (var j = 0, i = -1, m = on.length, o; j < m; ++j) {
      if (o = on[j], (!typename.type || o.type === typename.type) && o.name === typename.name) {
        this.removeEventListener(o.type, o.listener, o.options);
      } else {
        on[++i] = o;
      }
    }
    if (++i) on.length = i;
    else delete this.__on;
  };
}

function onAdd(typename, value, options) {
  return function() {
    var on = this.__on, o, listener = contextListener(value);
    if (on) for (var j = 0, m = on.length; j < m; ++j) {
      if ((o = on[j]).type === typename.type && o.name === typename.name) {
        this.removeEventListener(o.type, o.listener, o.options);
        this.addEventListener(o.type, o.listener = listener, o.options = options);
        o.value = value;
        return;
      }
    }
    this.addEventListener(typename.type, listener, options);
    o = {type: typename.type, name: typename.name, value: value, listener: listener, options: options};
    if (!on) this.__on = [o];
    else on.push(o);
  };
}

function selection_on(typename, value, options) {
  var typenames = parseTypenames(typename + ""), i, n = typenames.length, t;

  if (arguments.length < 2) {
    var on = this.node().__on;
    if (on) for (var j = 0, m = on.length, o; j < m; ++j) {
      for (i = 0, o = on[j]; i < n; ++i) {
        if ((t = typenames[i]).type === o.type && t.name === o.name) {
          return o.value;
        }
      }
    }
    return;
  }

  on = value ? onAdd : onRemove;
  for (i = 0; i < n; ++i) this.each(on(typenames[i], value, options));
  return this;
}

function dispatchEvent(node, type, params) {
  var window = defaultView(node),
      event = window.CustomEvent;

  if (typeof event === "function") {
    event = new event(type, params);
  } else {
    event = window.document.createEvent("Event");
    if (params) event.initEvent(type, params.bubbles, params.cancelable), event.detail = params.detail;
    else event.initEvent(type, false, false);
  }

  node.dispatchEvent(event);
}

function dispatchConstant(type, params) {
  return function() {
    return dispatchEvent(this, type, params);
  };
}

function dispatchFunction(type, params) {
  return function() {
    return dispatchEvent(this, type, params.apply(this, arguments));
  };
}

function selection_dispatch(type, params) {
  return this.each((typeof params === "function"
      ? dispatchFunction
      : dispatchConstant)(type, params));
}

function* selection_iterator() {
  for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) {
    for (var group = groups[j], i = 0, n = group.length, node; i < n; ++i) {
      if (node = group[i]) yield node;
    }
  }
}

var root = [null];

function Selection$1(groups, parents) {
  this._groups = groups;
  this._parents = parents;
}

function selection() {
  return new Selection$1([[document.documentElement]], root);
}

function selection_selection() {
  return this;
}

Selection$1.prototype = selection.prototype = {
  constructor: Selection$1,
  select: selection_select,
  selectAll: selection_selectAll,
  selectChild: selection_selectChild,
  selectChildren: selection_selectChildren,
  filter: selection_filter,
  data: selection_data,
  enter: selection_enter,
  exit: selection_exit,
  join: selection_join,
  merge: selection_merge,
  selection: selection_selection,
  order: selection_order,
  sort: selection_sort,
  call: selection_call,
  nodes: selection_nodes,
  node: selection_node,
  size: selection_size,
  empty: selection_empty,
  each: selection_each,
  attr: selection_attr,
  style: selection_style,
  property: selection_property,
  classed: selection_classed,
  text: selection_text,
  html: selection_html,
  raise: selection_raise,
  lower: selection_lower,
  append: selection_append,
  insert: selection_insert,
  remove: selection_remove,
  clone: selection_clone,
  datum: selection_datum,
  on: selection_on,
  dispatch: selection_dispatch,
  [Symbol.iterator]: selection_iterator
};

function select(selector) {
  return typeof selector === "string"
      ? new Selection$1([[document.querySelector(selector)]], [document.documentElement])
      : new Selection$1([[selector]], root);
}

var nextId = 0;

function Local() {
  this._ = "@" + (++nextId).toString(36);
}

Local.prototype = {
  constructor: Local,
  get: function(node) {
    var id = this._;
    while (!(id in node)) if (!(node = node.parentNode)) return;
    return node[id];
  },
  set: function(node, value) {
    return node[this._] = value;
  },
  remove: function(node) {
    return this._ in node && delete node[this._];
  },
  toString: function() {
    return this._;
  }
};

function sourceEvent(event) {
  let sourceEvent;
  while (sourceEvent = event.sourceEvent) event = sourceEvent;
  return event;
}

function pointer(event, node) {
  event = sourceEvent(event);
  if (node === undefined) node = event.currentTarget;
  if (node) {
    var svg = node.ownerSVGElement || node;
    if (svg.createSVGPoint) {
      var point = svg.createSVGPoint();
      point.x = event.clientX, point.y = event.clientY;
      point = point.matrixTransform(node.getScreenCTM().inverse());
      return [point.x, point.y];
    }
    if (node.getBoundingClientRect) {
      var rect = node.getBoundingClientRect();
      return [event.clientX - rect.left - node.clientLeft, event.clientY - rect.top - node.clientTop];
    }
  }
  return [event.pageX, event.pageY];
}

// https://d3js.org/d3-drag/ v3.0.1 Copyright 2010-2026 Mike Bostock

// These are typically used in conjunction with noevent to ensure that we can
// preventDefault on the event.
const nonpassive = {passive: false};
const nonpassivecapture = {capture: true, passive: false};

function nopropagation$1(event) {
  event.stopImmediatePropagation();
}

function noevent$1(event) {
  event.preventDefault();
  event.stopImmediatePropagation();
}

function nodrag(view) {
  var root = view.document.documentElement,
      selection = select(view).on("dragstart.drag", noevent$1, nonpassivecapture);
  if ("onselectstart" in root) {
    selection.on("selectstart.drag", noevent$1, nonpassivecapture);
  } else {
    root.__noselect = root.style.MozUserSelect;
    root.style.MozUserSelect = "none";
  }
}

function yesdrag(view, noclick) {
  var root = view.document.documentElement,
      selection = select(view).on("dragstart.drag", null);
  if (noclick) {
    selection.on("click.drag", noevent$1, nonpassivecapture);
    setTimeout(function() { selection.on("click.drag", null); }, 0);
  }
  if ("onselectstart" in root) {
    selection.on("selectstart.drag", null);
  } else {
    root.style.MozUserSelect = root.__noselect;
    delete root.__noselect;
  }
}

var constant$2 = x => () => x;

function DragEvent(type, {
  sourceEvent,
  subject,
  target,
  identifier,
  active,
  x, y, dx, dy,
  dispatch
}) {
  Object.defineProperties(this, {
    type: {value: type, enumerable: true, configurable: true},
    sourceEvent: {value: sourceEvent, enumerable: true, configurable: true},
    subject: {value: subject, enumerable: true, configurable: true},
    target: {value: target, enumerable: true, configurable: true},
    identifier: {value: identifier, enumerable: true, configurable: true},
    active: {value: active, enumerable: true, configurable: true},
    x: {value: x, enumerable: true, configurable: true},
    y: {value: y, enumerable: true, configurable: true},
    dx: {value: dx, enumerable: true, configurable: true},
    dy: {value: dy, enumerable: true, configurable: true},
    _: {value: dispatch}
  });
}

DragEvent.prototype.on = function() {
  var value = this._.on.apply(this._, arguments);
  return value === this._ ? this : value;
};

// Ignore right-click, since that should open the context menu.
function defaultFilter$1(event) {
  return !event.ctrlKey && !event.button;
}

function defaultContainer() {
  return this.parentNode;
}

function defaultSubject(event, d) {
  return d == null ? {x: event.x, y: event.y} : d;
}

function defaultTouchable$1() {
  return navigator.maxTouchPoints || ("ontouchstart" in this);
}

function drag() {
  var filter = defaultFilter$1,
      container = defaultContainer,
      subject = defaultSubject,
      touchable = defaultTouchable$1,
      gestures = {},
      listeners = dispatch("start", "drag", "end"),
      active = 0,
      mousedownx,
      mousedowny,
      mousemoving,
      touchending,
      clickDistance2 = 0;

  function drag(selection) {
    selection
        .on("mousedown.drag", mousedowned)
      .filter(touchable)
        .on("touchstart.drag", touchstarted)
        .on("touchmove.drag", touchmoved, nonpassive)
        .on("touchend.drag touchcancel.drag", touchended)
        .style("touch-action", "none")
        .style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }

  function mousedowned(event, d) {
    if (touchending || !filter.call(this, event, d)) return;
    var gesture = beforestart(this, container.call(this, event, d), event, d, "mouse");
    if (!gesture) return;
    select(event.view)
      .on("mousemove.drag", mousemoved, nonpassivecapture)
      .on("mouseup.drag", mouseupped, nonpassivecapture);
    nodrag(event.view);
    nopropagation$1(event);
    mousemoving = false;
    mousedownx = event.clientX;
    mousedowny = event.clientY;
    gesture("start", event);
  }

  function mousemoved(event) {
    noevent$1(event);
    if (!mousemoving) {
      var dx = event.clientX - mousedownx, dy = event.clientY - mousedowny;
      mousemoving = dx * dx + dy * dy > clickDistance2;
    }
    gestures.mouse("drag", event);
  }

  function mouseupped(event) {
    select(event.view).on("mousemove.drag mouseup.drag", null);
    yesdrag(event.view, mousemoving);
    noevent$1(event);
    gestures.mouse("end", event);
  }

  function touchstarted(event, d) {
    if (!filter.call(this, event, d)) return;
    var touches = event.changedTouches,
        c = container.call(this, event, d),
        n = touches.length, i, gesture;

    for (i = 0; i < n; ++i) {
      if (gesture = beforestart(this, c, event, d, touches[i].identifier, touches[i])) {
        nopropagation$1(event);
        gesture("start", event, touches[i]);
      }
    }
  }

  function touchmoved(event) {
    var touches = event.changedTouches,
        n = touches.length, i, gesture;

    for (i = 0; i < n; ++i) {
      if (gesture = gestures[touches[i].identifier]) {
        noevent$1(event);
        gesture("drag", event, touches[i]);
      }
    }
  }

  function touchended(event) {
    var touches = event.changedTouches,
        n = touches.length, i, gesture;

    if (touchending) clearTimeout(touchending);
    touchending = setTimeout(function() { touchending = null; }, 500); // Ghost clicks are delayed!
    for (i = 0; i < n; ++i) {
      if (gesture = gestures[touches[i].identifier]) {
        nopropagation$1(event);
        gesture("end", event, touches[i]);
      }
    }
  }

  function beforestart(that, container, event, d, identifier, touch) {
    var dispatch = listeners.copy(),
        p = pointer(touch || event, container), dx, dy,
        s;

    if ((s = subject.call(that, new DragEvent("beforestart", {
        sourceEvent: event,
        target: drag,
        identifier,
        active,
        x: p[0],
        y: p[1],
        dx: 0,
        dy: 0,
        dispatch
      }), d)) == null) return;

    dx = s.x - p[0] || 0;
    dy = s.y - p[1] || 0;

    return function gesture(type, event, touch) {
      var p0 = p, n;
      switch (type) {
        case "start": gestures[identifier] = gesture, n = active++; break;
        case "end": delete gestures[identifier], --active; // falls through
        case "drag": p = pointer(touch || event, container), n = active; break;
      }
      dispatch.call(
        type,
        that,
        new DragEvent(type, {
          sourceEvent: event,
          subject: s,
          target: drag,
          identifier,
          active: n,
          x: p[0] + dx,
          y: p[1] + dy,
          dx: p[0] - p0[0],
          dy: p[1] - p0[1],
          dispatch
        }),
        d
      );
    };
  }

  drag.filter = function(_) {
    return arguments.length ? (filter = typeof _ === "function" ? _ : constant$2(!!_), drag) : filter;
  };

  drag.container = function(_) {
    return arguments.length ? (container = typeof _ === "function" ? _ : constant$2(_), drag) : container;
  };

  drag.subject = function(_) {
    return arguments.length ? (subject = typeof _ === "function" ? _ : constant$2(_), drag) : subject;
  };

  drag.touchable = function(_) {
    return arguments.length ? (touchable = typeof _ === "function" ? _ : constant$2(!!_), drag) : touchable;
  };

  drag.on = function() {
    var value = listeners.on.apply(listeners, arguments);
    return value === listeners ? drag : value;
  };

  drag.clickDistance = function(_) {
    return arguments.length ? (clickDistance2 = (_ = +_) * _, drag) : Math.sqrt(clickDistance2);
  };

  return drag;
}

// https://d3js.org/d3-color/ v3.1.1 Copyright 2010-2026 Mike Bostock
function define(constructor, factory, prototype) {
  constructor.prototype = factory.prototype = prototype;
  prototype.constructor = constructor;
}

function extend(parent, definition) {
  var prototype = Object.create(parent.prototype);
  for (var key in definition) prototype[key] = definition[key];
  return prototype;
}

function Color() {}

var darker = 0.7;
var brighter = 1 / darker;

var reI = "\\s*([+-]?\\d+)\\s*",
    reN = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
    reP = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
    reHex = /^#([0-9a-f]{3,8})$/,
    reRgbInteger = new RegExp(`^rgb\\(${reI},${reI},${reI}\\)$`),
    reRgbPercent = new RegExp(`^rgb\\(${reP},${reP},${reP}\\)$`),
    reRgbaInteger = new RegExp(`^rgba\\(${reI},${reI},${reI},${reN}\\)$`),
    reRgbaPercent = new RegExp(`^rgba\\(${reP},${reP},${reP},${reN}\\)$`),
    reHslPercent = new RegExp(`^hsl\\(${reN},${reP},${reP}\\)$`),
    reHslaPercent = new RegExp(`^hsla\\(${reN},${reP},${reP},${reN}\\)$`);

var named = {
  aliceblue: 0xf0f8ff,
  antiquewhite: 0xfaebd7,
  aqua: 0x00ffff,
  aquamarine: 0x7fffd4,
  azure: 0xf0ffff,
  beige: 0xf5f5dc,
  bisque: 0xffe4c4,
  black: 0x000000,
  blanchedalmond: 0xffebcd,
  blue: 0x0000ff,
  blueviolet: 0x8a2be2,
  brown: 0xa52a2a,
  burlywood: 0xdeb887,
  cadetblue: 0x5f9ea0,
  chartreuse: 0x7fff00,
  chocolate: 0xd2691e,
  coral: 0xff7f50,
  cornflowerblue: 0x6495ed,
  cornsilk: 0xfff8dc,
  crimson: 0xdc143c,
  cyan: 0x00ffff,
  darkblue: 0x00008b,
  darkcyan: 0x008b8b,
  darkgoldenrod: 0xb8860b,
  darkgray: 0xa9a9a9,
  darkgreen: 0x006400,
  darkgrey: 0xa9a9a9,
  darkkhaki: 0xbdb76b,
  darkmagenta: 0x8b008b,
  darkolivegreen: 0x556b2f,
  darkorange: 0xff8c00,
  darkorchid: 0x9932cc,
  darkred: 0x8b0000,
  darksalmon: 0xe9967a,
  darkseagreen: 0x8fbc8f,
  darkslateblue: 0x483d8b,
  darkslategray: 0x2f4f4f,
  darkslategrey: 0x2f4f4f,
  darkturquoise: 0x00ced1,
  darkviolet: 0x9400d3,
  deeppink: 0xff1493,
  deepskyblue: 0x00bfff,
  dimgray: 0x696969,
  dimgrey: 0x696969,
  dodgerblue: 0x1e90ff,
  firebrick: 0xb22222,
  floralwhite: 0xfffaf0,
  forestgreen: 0x228b22,
  fuchsia: 0xff00ff,
  gainsboro: 0xdcdcdc,
  ghostwhite: 0xf8f8ff,
  gold: 0xffd700,
  goldenrod: 0xdaa520,
  gray: 0x808080,
  green: 0x008000,
  greenyellow: 0xadff2f,
  grey: 0x808080,
  honeydew: 0xf0fff0,
  hotpink: 0xff69b4,
  indianred: 0xcd5c5c,
  indigo: 0x4b0082,
  ivory: 0xfffff0,
  khaki: 0xf0e68c,
  lavender: 0xe6e6fa,
  lavenderblush: 0xfff0f5,
  lawngreen: 0x7cfc00,
  lemonchiffon: 0xfffacd,
  lightblue: 0xadd8e6,
  lightcoral: 0xf08080,
  lightcyan: 0xe0ffff,
  lightgoldenrodyellow: 0xfafad2,
  lightgray: 0xd3d3d3,
  lightgreen: 0x90ee90,
  lightgrey: 0xd3d3d3,
  lightpink: 0xffb6c1,
  lightsalmon: 0xffa07a,
  lightseagreen: 0x20b2aa,
  lightskyblue: 0x87cefa,
  lightslategray: 0x778899,
  lightslategrey: 0x778899,
  lightsteelblue: 0xb0c4de,
  lightyellow: 0xffffe0,
  lime: 0x00ff00,
  limegreen: 0x32cd32,
  linen: 0xfaf0e6,
  magenta: 0xff00ff,
  maroon: 0x800000,
  mediumaquamarine: 0x66cdaa,
  mediumblue: 0x0000cd,
  mediumorchid: 0xba55d3,
  mediumpurple: 0x9370db,
  mediumseagreen: 0x3cb371,
  mediumslateblue: 0x7b68ee,
  mediumspringgreen: 0x00fa9a,
  mediumturquoise: 0x48d1cc,
  mediumvioletred: 0xc71585,
  midnightblue: 0x191970,
  mintcream: 0xf5fffa,
  mistyrose: 0xffe4e1,
  moccasin: 0xffe4b5,
  navajowhite: 0xffdead,
  navy: 0x000080,
  oldlace: 0xfdf5e6,
  olive: 0x808000,
  olivedrab: 0x6b8e23,
  orange: 0xffa500,
  orangered: 0xff4500,
  orchid: 0xda70d6,
  palegoldenrod: 0xeee8aa,
  palegreen: 0x98fb98,
  paleturquoise: 0xafeeee,
  palevioletred: 0xdb7093,
  papayawhip: 0xffefd5,
  peachpuff: 0xffdab9,
  peru: 0xcd853f,
  pink: 0xffc0cb,
  plum: 0xdda0dd,
  powderblue: 0xb0e0e6,
  purple: 0x800080,
  rebeccapurple: 0x663399,
  red: 0xff0000,
  rosybrown: 0xbc8f8f,
  royalblue: 0x4169e1,
  saddlebrown: 0x8b4513,
  salmon: 0xfa8072,
  sandybrown: 0xf4a460,
  seagreen: 0x2e8b57,
  seashell: 0xfff5ee,
  sienna: 0xa0522d,
  silver: 0xc0c0c0,
  skyblue: 0x87ceeb,
  slateblue: 0x6a5acd,
  slategray: 0x708090,
  slategrey: 0x708090,
  snow: 0xfffafa,
  springgreen: 0x00ff7f,
  steelblue: 0x4682b4,
  tan: 0xd2b48c,
  teal: 0x008080,
  thistle: 0xd8bfd8,
  tomato: 0xff6347,
  turquoise: 0x40e0d0,
  violet: 0xee82ee,
  wheat: 0xf5deb3,
  white: 0xffffff,
  whitesmoke: 0xf5f5f5,
  yellow: 0xffff00,
  yellowgreen: 0x9acd32
};

define(Color, color, {
  copy(channels) {
    return Object.assign(new this.constructor, this, channels);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: color_formatHex, // Deprecated! Use color.formatHex.
  formatHex: color_formatHex,
  formatHex8: color_formatHex8,
  formatHsl: color_formatHsl,
  formatRgb: color_formatRgb,
  toString: color_formatRgb
});

function color_formatHex() {
  return this.rgb().formatHex();
}

function color_formatHex8() {
  return this.rgb().formatHex8();
}

function color_formatHsl() {
  return hslConvert(this).formatHsl();
}

function color_formatRgb() {
  return this.rgb().formatRgb();
}

function color(format) {
  var m, l;
  format = (format + "").trim().toLowerCase();
  return (m = reHex.exec(format)) ? (l = m[1].length, m = parseInt(m[1], 16), l === 6 ? rgbn(m) // #ff0000
      : l === 3 ? new Rgb((m >> 8 & 0xf) | (m >> 4 & 0xf0), (m >> 4 & 0xf) | (m & 0xf0), ((m & 0xf) << 4) | (m & 0xf), 1) // #f00
      : l === 8 ? rgba(m >> 24 & 0xff, m >> 16 & 0xff, m >> 8 & 0xff, (m & 0xff) / 0xff) // #ff000000
      : l === 4 ? rgba((m >> 12 & 0xf) | (m >> 8 & 0xf0), (m >> 8 & 0xf) | (m >> 4 & 0xf0), (m >> 4 & 0xf) | (m & 0xf0), (((m & 0xf) << 4) | (m & 0xf)) / 0xff) // #f000
      : null) // invalid hex
      : (m = reRgbInteger.exec(format)) ? new Rgb(m[1], m[2], m[3], 1) // rgb(255, 0, 0)
      : (m = reRgbPercent.exec(format)) ? new Rgb(m[1] * 255 / 100, m[2] * 255 / 100, m[3] * 255 / 100, 1) // rgb(100%, 0%, 0%)
      : (m = reRgbaInteger.exec(format)) ? rgba(m[1], m[2], m[3], m[4]) // rgba(255, 0, 0, 1)
      : (m = reRgbaPercent.exec(format)) ? rgba(m[1] * 255 / 100, m[2] * 255 / 100, m[3] * 255 / 100, m[4]) // rgb(100%, 0%, 0%, 1)
      : (m = reHslPercent.exec(format)) ? hsla(m[1], m[2] / 100, m[3] / 100, 1) // hsl(120, 50%, 50%)
      : (m = reHslaPercent.exec(format)) ? hsla(m[1], m[2] / 100, m[3] / 100, m[4]) // hsla(120, 50%, 50%, 1)
      : named.hasOwnProperty(format) ? rgbn(named[format]) // eslint-disable-line no-prototype-builtins
      : format === "transparent" ? new Rgb(NaN, NaN, NaN, 0)
      : null;
}

function rgbn(n) {
  return new Rgb(n >> 16 & 0xff, n >> 8 & 0xff, n & 0xff, 1);
}

function rgba(r, g, b, a) {
  if (a <= 0) r = g = b = NaN;
  return new Rgb(r, g, b, a);
}

function rgbConvert(o) {
  if (!(o instanceof Color)) o = color(o);
  if (!o) return new Rgb;
  o = o.rgb();
  return new Rgb(o.r, o.g, o.b, o.opacity);
}

function rgb$1(r, g, b, opacity) {
  return arguments.length === 1 ? rgbConvert(r) : new Rgb(r, g, b, opacity == null ? 1 : opacity);
}

function Rgb(r, g, b, opacity) {
  this.r = +r;
  this.g = +g;
  this.b = +b;
  this.opacity = +opacity;
}

define(Rgb, rgb$1, extend(Color, {
  brighter(k) {
    k = k == null ? brighter : Math.pow(brighter, k);
    return new Rgb(this.r * k, this.g * k, this.b * k, this.opacity);
  },
  darker(k) {
    k = k == null ? darker : Math.pow(darker, k);
    return new Rgb(this.r * k, this.g * k, this.b * k, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Rgb(clampi(this.r), clampi(this.g), clampi(this.b), clampa(this.opacity));
  },
  displayable() {
    return (-0.5 <= this.r && this.r < 255.5)
        && (-0.5 <= this.g && this.g < 255.5)
        && (-0.5 <= this.b && this.b < 255.5)
        && (0 <= this.opacity && this.opacity <= 1);
  },
  hex: rgb_formatHex, // Deprecated! Use color.formatHex.
  formatHex: rgb_formatHex,
  formatHex8: rgb_formatHex8,
  formatRgb: rgb_formatRgb,
  toString: rgb_formatRgb
}));

function rgb_formatHex() {
  return `#${hex(this.r)}${hex(this.g)}${hex(this.b)}`;
}

function rgb_formatHex8() {
  return `#${hex(this.r)}${hex(this.g)}${hex(this.b)}${hex((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}

function rgb_formatRgb() {
  const a = clampa(this.opacity);
  return `${a === 1 ? "rgb(" : "rgba("}${clampi(this.r)}, ${clampi(this.g)}, ${clampi(this.b)}${a === 1 ? ")" : `, ${a})`}`;
}

function clampa(opacity) {
  return isNaN(opacity) ? 1 : Math.max(0, Math.min(1, opacity));
}

function clampi(value) {
  return Math.max(0, Math.min(255, Math.round(value) || 0));
}

function hex(value) {
  value = clampi(value);
  return (value < 16 ? "0" : "") + value.toString(16);
}

function hsla(h, s, l, a) {
  if (a <= 0) h = s = l = NaN;
  else if (l <= 0 || l >= 1) h = s = NaN;
  else if (s <= 0) h = NaN;
  return new Hsl(h, s, l, a);
}

function hslConvert(o) {
  if (o instanceof Hsl) return new Hsl(o.h, o.s, o.l, o.opacity);
  if (!(o instanceof Color)) o = color(o);
  if (!o) return new Hsl;
  if (o instanceof Hsl) return o;
  o = o.rgb();
  var r = o.r / 255,
      g = o.g / 255,
      b = o.b / 255,
      min = Math.min(r, g, b),
      max = Math.max(r, g, b),
      h = NaN,
      s = max - min,
      l = (max + min) / 2;
  if (s) {
    if (r === max) h = (g - b) / s + (g < b) * 6;
    else if (g === max) h = (b - r) / s + 2;
    else h = (r - g) / s + 4;
    s /= l < 0.5 ? max + min : 2 - max - min;
    h *= 60;
  } else {
    s = l > 0 && l < 1 ? 0 : h;
  }
  return new Hsl(h, s, l, o.opacity);
}

function hsl(h, s, l, opacity) {
  return arguments.length === 1 ? hslConvert(h) : new Hsl(h, s, l, opacity == null ? 1 : opacity);
}

function Hsl(h, s, l, opacity) {
  this.h = +h;
  this.s = +s;
  this.l = +l;
  this.opacity = +opacity;
}

define(Hsl, hsl, extend(Color, {
  brighter(k) {
    k = k == null ? brighter : Math.pow(brighter, k);
    return new Hsl(this.h, this.s, this.l * k, this.opacity);
  },
  darker(k) {
    k = k == null ? darker : Math.pow(darker, k);
    return new Hsl(this.h, this.s, this.l * k, this.opacity);
  },
  rgb() {
    var h = this.h % 360 + (this.h < 0) * 360,
        s = isNaN(h) || isNaN(this.s) ? 0 : this.s,
        l = this.l,
        m2 = l + (l < 0.5 ? l : 1 - l) * s,
        m1 = 2 * l - m2;
    return new Rgb(
      hsl2rgb(h >= 240 ? h - 240 : h + 120, m1, m2),
      hsl2rgb(h, m1, m2),
      hsl2rgb(h < 120 ? h + 240 : h - 120, m1, m2),
      this.opacity
    );
  },
  clamp() {
    return new Hsl(clamph(this.h), clampt(this.s), clampt(this.l), clampa(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s))
        && (0 <= this.l && this.l <= 1)
        && (0 <= this.opacity && this.opacity <= 1);
  },
  formatHsl() {
    const a = clampa(this.opacity);
    return `${a === 1 ? "hsl(" : "hsla("}${clamph(this.h)}, ${clampt(this.s) * 100}%, ${clampt(this.l) * 100}%${a === 1 ? ")" : `, ${a})`}`;
  }
}));

function clamph(value) {
  value = (value || 0) % 360;
  return value < 0 ? value + 360 : value;
}

function clampt(value) {
  return Math.max(0, Math.min(1, value || 0));
}

/* From FvD 13.37, CSS Color Module Level 3 */
function hsl2rgb(h, m1, m2) {
  return (h < 60 ? m1 + (m2 - m1) * h / 60
      : h < 180 ? m2
      : h < 240 ? m1 + (m2 - m1) * (240 - h) / 60
      : m1) * 255;
}

const radians = Math.PI / 180;
const degrees$1 = 180 / Math.PI;

// https://observablehq.com/@mbostock/lab-and-rgb
const K = 18,
    Xn = 0.96422,
    Yn = 1,
    Zn = 0.82521,
    t0 = 4 / 29,
    t1 = 6 / 29,
    t2 = 3 * t1 * t1,
    t3 = t1 * t1 * t1;

function labConvert(o) {
  if (o instanceof Lab) return new Lab(o.l, o.a, o.b, o.opacity);
  if (o instanceof Hcl) return hcl2lab(o);
  if (!(o instanceof Rgb)) o = rgbConvert(o);
  var r = rgb2lrgb(o.r),
      g = rgb2lrgb(o.g),
      b = rgb2lrgb(o.b),
      y = xyz2lab((0.2225045 * r + 0.7168786 * g + 0.0606169 * b) / Yn), x, z;
  if (r === g && g === b) x = z = y; else {
    x = xyz2lab((0.4360747 * r + 0.3850649 * g + 0.1430804 * b) / Xn);
    z = xyz2lab((0.0139322 * r + 0.0971045 * g + 0.7141733 * b) / Zn);
  }
  return new Lab(116 * y - 16, 500 * (x - y), 200 * (y - z), o.opacity);
}

function lab(l, a, b, opacity) {
  return arguments.length === 1 ? labConvert(l) : new Lab(l, a, b, opacity == null ? 1 : opacity);
}

function Lab(l, a, b, opacity) {
  this.l = +l;
  this.a = +a;
  this.b = +b;
  this.opacity = +opacity;
}

define(Lab, lab, extend(Color, {
  brighter(k) {
    return new Lab(this.l + K * (k == null ? 1 : k), this.a, this.b, this.opacity);
  },
  darker(k) {
    return new Lab(this.l - K * (k == null ? 1 : k), this.a, this.b, this.opacity);
  },
  rgb() {
    var y = (this.l + 16) / 116,
        x = isNaN(this.a) ? y : y + this.a / 500,
        z = isNaN(this.b) ? y : y - this.b / 200;
    x = Xn * lab2xyz(x);
    y = Yn * lab2xyz(y);
    z = Zn * lab2xyz(z);
    return new Rgb(
      lrgb2rgb( 3.1338561 * x - 1.6168667 * y - 0.4906146 * z),
      lrgb2rgb(-0.9787684 * x + 1.9161415 * y + 0.0334540 * z),
      lrgb2rgb( 0.0719453 * x - 0.2289914 * y + 1.4052427 * z),
      this.opacity
    );
  }
}));

function xyz2lab(t) {
  return t > t3 ? Math.pow(t, 1 / 3) : t / t2 + t0;
}

function lab2xyz(t) {
  return t > t1 ? t * t * t : t2 * (t - t0);
}

function lrgb2rgb(x) {
  return 255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055);
}

function rgb2lrgb(x) {
  return (x /= 255) <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
}

function hclConvert(o) {
  if (o instanceof Hcl) return new Hcl(o.h, o.c, o.l, o.opacity);
  if (!(o instanceof Lab)) o = labConvert(o);
  if (o.a === 0 && o.b === 0) return new Hcl(NaN, 0 < o.l && o.l < 100 ? 0 : NaN, o.l, o.opacity);
  var h = Math.atan2(o.b, o.a) * degrees$1;
  return new Hcl(h < 0 ? h + 360 : h, Math.sqrt(o.a * o.a + o.b * o.b), o.l, o.opacity);
}

function hcl(h, c, l, opacity) {
  return arguments.length === 1 ? hclConvert(h) : new Hcl(h, c, l, opacity == null ? 1 : opacity);
}

function Hcl(h, c, l, opacity) {
  this.h = +h;
  this.c = +c;
  this.l = +l;
  this.opacity = +opacity;
}

function hcl2lab(o) {
  if (isNaN(o.h)) return new Lab(o.l, 0, 0, o.opacity);
  var h = o.h * radians;
  return new Lab(o.l, Math.cos(h) * o.c, Math.sin(h) * o.c, o.opacity);
}

define(Hcl, hcl, extend(Color, {
  brighter(k) {
    return new Hcl(this.h, this.c, this.l + K * (k == null ? 1 : k), this.opacity);
  },
  darker(k) {
    return new Hcl(this.h, this.c, this.l - K * (k == null ? 1 : k), this.opacity);
  },
  rgb() {
    return hcl2lab(this).rgb();
  }
}));

var A = -0.14861,
    B = 1.78277,
    C = -0.29227,
    D = -0.90649,
    E = 1.97294,
    ED = E * D,
    EB = E * B,
    BC_DA = B * C - D * A;

function cubehelixConvert(o) {
  if (o instanceof Cubehelix) return new Cubehelix(o.h, o.s, o.l, o.opacity);
  if (!(o instanceof Rgb)) o = rgbConvert(o);
  var r = o.r / 255,
      g = o.g / 255,
      b = o.b / 255,
      l = (BC_DA * b + ED * r - EB * g) / (BC_DA + ED - EB),
      bl = b - l,
      k = (E * (g - l) - C * bl) / D,
      s = Math.sqrt(k * k + bl * bl) / (E * l * (1 - l)), // NaN if l=0 or l=1
      h = s ? Math.atan2(k, bl) * degrees$1 - 120 : NaN;
  return new Cubehelix(h < 0 ? h + 360 : h, s, l, o.opacity);
}

function cubehelix$1(h, s, l, opacity) {
  return arguments.length === 1 ? cubehelixConvert(h) : new Cubehelix(h, s, l, opacity == null ? 1 : opacity);
}

function Cubehelix(h, s, l, opacity) {
  this.h = +h;
  this.s = +s;
  this.l = +l;
  this.opacity = +opacity;
}

define(Cubehelix, cubehelix$1, extend(Color, {
  brighter(k) {
    k = k == null ? brighter : Math.pow(brighter, k);
    return new Cubehelix(this.h, this.s, this.l * k, this.opacity);
  },
  darker(k) {
    k = k == null ? darker : Math.pow(darker, k);
    return new Cubehelix(this.h, this.s, this.l * k, this.opacity);
  },
  rgb() {
    var h = isNaN(this.h) ? 0 : (this.h + 120) * radians,
        l = +this.l,
        a = isNaN(this.s) ? 0 : this.s * l * (1 - l),
        cosh = Math.cos(h),
        sinh = Math.sin(h);
    return new Rgb(
      255 * (l + a * (A * cosh + B * sinh)),
      255 * (l + a * (C * cosh + D * sinh)),
      255 * (l + a * (E * cosh)),
      this.opacity
    );
  }
}));

// https://d3js.org/d3-interpolate/ v3.0.2 Copyright 2010-2026 Mike Bostock

var constant$1 = x => () => x;

function linear(a, d) {
  return function(t) {
    return a + t * d;
  };
}

function exponential(a, b, y) {
  return a = Math.pow(a, y), b = Math.pow(b, y) - a, y = 1 / y, function(t) {
    return Math.pow(a + t * b, y);
  };
}

function hue$1(a, b) {
  var d = b - a;
  return d ? linear(a, d > 180 || d < -180 ? d - 360 * Math.round(d / 360) : d) : constant$1(isNaN(a) ? b : a);
}

function gamma(y) {
  return (y = +y) === 1 ? nogamma : function(a, b) {
    return b - a ? exponential(a, b, y) : constant$1(isNaN(a) ? b : a);
  };
}

function nogamma(a, b) {
  var d = b - a;
  return d ? linear(a, d) : constant$1(isNaN(a) ? b : a);
}

var rgb = (function rgbGamma(y) {
  var color = gamma(y);

  function rgb(start, end) {
    var r = color((start = rgb$1(start)).r, (end = rgb$1(end)).r),
        g = color(start.g, end.g),
        b = color(start.b, end.b),
        opacity = nogamma(start.opacity, end.opacity);
    return function(t) {
      start.r = r(t);
      start.g = g(t);
      start.b = b(t);
      start.opacity = opacity(t);
      return start + "";
    };
  }

  rgb.gamma = rgbGamma;

  return rgb;
})(1);

function numberArray(a, b) {
  if (!b) b = [];
  var n = a ? Math.min(b.length, a.length) : 0,
      c = b.slice(),
      i;
  return function(t) {
    for (i = 0; i < n; ++i) c[i] = a[i] * (1 - t) + b[i] * t;
    return c;
  };
}

function isNumberArray(x) {
  return ArrayBuffer.isView(x) && !(x instanceof DataView);
}

function genericArray(a, b) {
  var nb = b ? b.length : 0,
      na = a ? Math.min(nb, a.length) : 0,
      x = new Array(na),
      c = new Array(nb),
      i;

  for (i = 0; i < na; ++i) x[i] = value(a[i], b[i]);
  for (; i < nb; ++i) c[i] = b[i];

  return function(t) {
    for (i = 0; i < na; ++i) c[i] = x[i](t);
    return c;
  };
}

function date(a, b) {
  var d = new Date;
  return a = +a, b = +b, function(t) {
    return d.setTime(a * (1 - t) + b * t), d;
  };
}

function number(a, b) {
  return a = +a, b = +b, function(t) {
    return a * (1 - t) + b * t;
  };
}

function object(a, b) {
  var i = {},
      c = {},
      k;

  if (a === null || typeof a !== "object") a = {};
  if (b === null || typeof b !== "object") b = {};

  for (k in b) {
    if (k in a) {
      i[k] = value(a[k], b[k]);
    } else {
      c[k] = b[k];
    }
  }

  return function(t) {
    for (k in i) c[k] = i[k](t);
    return c;
  };
}

var reA = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
    reB = new RegExp(reA.source, "g");

function zero(b) {
  return function() {
    return b;
  };
}

function one(b) {
  return function(t) {
    return b(t) + "";
  };
}

function string(a, b) {
  var bi = reA.lastIndex = reB.lastIndex = 0, // scan index for next number in b
      am, // current match in a
      bm, // current match in b
      bs, // string preceding current number in b, if any
      i = -1, // index in s
      s = [], // string constants and placeholders
      q = []; // number interpolators

  // Coerce inputs to strings.
  a = a + "", b = b + "";

  // Interpolate pairs of numbers in a & b.
  while ((am = reA.exec(a))
      && (bm = reB.exec(b))) {
    if ((bs = bm.index) > bi) { // a string precedes the next number in b
      bs = b.slice(bi, bs);
      if (s[i]) s[i] += bs; // coalesce with previous string
      else s[++i] = bs;
    }
    if ((am = am[0]) === (bm = bm[0])) { // numbers in a & b match
      if (s[i]) s[i] += bm; // coalesce with previous string
      else s[++i] = bm;
    } else { // interpolate non-matching numbers
      s[++i] = null;
      q.push({i: i, x: number(am, bm)});
    }
    bi = reB.lastIndex;
  }

  // Add remains of b.
  if (bi < b.length) {
    bs = b.slice(bi);
    if (s[i]) s[i] += bs; // coalesce with previous string
    else s[++i] = bs;
  }

  // Special optimization for only a single match.
  // Otherwise, interpolate each of the numbers and rejoin the string.
  return s.length < 2 ? (q[0]
      ? one(q[0].x)
      : zero(b))
      : (b = q.length, function(t) {
          for (var i = 0, o; i < b; ++i) s[(o = q[i]).i] = o.x(t);
          return s.join("");
        });
}

function value(a, b) {
  var t = typeof b, c;
  return b == null || t === "boolean" ? constant$1(b)
      : (t === "number" ? number
      : t === "string" ? ((c = color(b)) ? (b = c, rgb) : string)
      : b instanceof color ? rgb
      : b instanceof Date ? date
      : isNumberArray(b) ? numberArray
      : Array.isArray(b) ? genericArray
      : typeof b.valueOf !== "function" && typeof b.toString !== "function" || isNaN(b) ? object
      : number)(a, b);
}

var degrees = 180 / Math.PI;

var identity$2 = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};

function decompose(a, b, c, d, e, f) {
  var scaleX, scaleY, skewX;
  if (scaleX = Math.sqrt(a * a + b * b)) a /= scaleX, b /= scaleX;
  if (skewX = a * c + b * d) c -= a * skewX, d -= b * skewX;
  if (scaleY = Math.sqrt(c * c + d * d)) c /= scaleY, d /= scaleY, skewX /= scaleY;
  if (a * d < b * c) a = -a, b = -b, skewX = -skewX, scaleX = -scaleX;
  return {
    translateX: e,
    translateY: f,
    rotate: Math.atan2(b, a) * degrees,
    skewX: Math.atan(skewX) * degrees,
    scaleX: scaleX,
    scaleY: scaleY
  };
}

var svgNode;

/* eslint-disable no-undef */
function parseCss(value) {
  const m = new (typeof DOMMatrix === "function" ? DOMMatrix : WebKitCSSMatrix)(value + "");
  return m.isIdentity ? identity$2 : decompose(m.a, m.b, m.c, m.d, m.e, m.f);
}

function parseSvg(value) {
  if (value == null) return identity$2;
  if (!svgNode) svgNode = document.createElementNS("http://www.w3.org/2000/svg", "g");
  svgNode.setAttribute("transform", value);
  if (!(value = svgNode.transform.baseVal.consolidate())) return identity$2;
  value = value.matrix;
  return decompose(value.a, value.b, value.c, value.d, value.e, value.f);
}

function interpolateTransform(parse, pxComma, pxParen, degParen) {

  function pop(s) {
    return s.length ? s.pop() + " " : "";
  }

  function translate(xa, ya, xb, yb, s, q) {
    if (xa !== xb || ya !== yb) {
      var i = s.push("translate(", null, pxComma, null, pxParen);
      q.push({i: i - 4, x: number(xa, xb)}, {i: i - 2, x: number(ya, yb)});
    } else if (xb || yb) {
      s.push("translate(" + xb + pxComma + yb + pxParen);
    }
  }

  function rotate(a, b, s, q) {
    if (a !== b) {
      if (a - b > 180) b += 360; else if (b - a > 180) a += 360; // shortest path
      q.push({i: s.push(pop(s) + "rotate(", null, degParen) - 2, x: number(a, b)});
    } else if (b) {
      s.push(pop(s) + "rotate(" + b + degParen);
    }
  }

  function skewX(a, b, s, q) {
    if (a !== b) {
      q.push({i: s.push(pop(s) + "skewX(", null, degParen) - 2, x: number(a, b)});
    } else if (b) {
      s.push(pop(s) + "skewX(" + b + degParen);
    }
  }

  function scale(xa, ya, xb, yb, s, q) {
    if (xa !== xb || ya !== yb) {
      var i = s.push(pop(s) + "scale(", null, ",", null, ")");
      q.push({i: i - 4, x: number(xa, xb)}, {i: i - 2, x: number(ya, yb)});
    } else if (xb !== 1 || yb !== 1) {
      s.push(pop(s) + "scale(" + xb + "," + yb + ")");
    }
  }

  return function(a, b) {
    var s = [], // string constants and placeholders
        q = []; // number interpolators
    a = parse(a), b = parse(b);
    translate(a.translateX, a.translateY, b.translateX, b.translateY, s, q);
    rotate(a.rotate, b.rotate, s, q);
    skewX(a.skewX, b.skewX, s, q);
    scale(a.scaleX, a.scaleY, b.scaleX, b.scaleY, s, q);
    a = b = null; // gc
    return function(t) {
      var i = -1, n = q.length, o;
      while (++i < n) s[(o = q[i]).i] = o.x(t);
      return s.join("");
    };
  };
}

var interpolateTransformCss = interpolateTransform(parseCss, "px, ", "px)", "deg)");
var interpolateTransformSvg = interpolateTransform(parseSvg, ", ", ")", ")");

var epsilon2 = 1e-12;

function cosh(x) {
  return ((x = Math.exp(x)) + 1 / x) / 2;
}

function sinh(x) {
  return ((x = Math.exp(x)) - 1 / x) / 2;
}

function tanh(x) {
  return ((x = Math.exp(2 * x)) - 1) / (x + 1);
}

var zoom$1 = (function zoomRho(rho, rho2, rho4) {

  // p0 = [ux0, uy0, w0]
  // p1 = [ux1, uy1, w1]
  function zoom(p0, p1) {
    var ux0 = p0[0], uy0 = p0[1], w0 = p0[2],
        ux1 = p1[0], uy1 = p1[1], w1 = p1[2],
        dx = ux1 - ux0,
        dy = uy1 - uy0,
        d2 = dx * dx + dy * dy,
        i,
        S;

    // Special case for u0 ≅ u1.
    if (d2 < epsilon2) {
      S = Math.log(w1 / w0) / rho;
      i = function(t) {
        return [
          ux0 + t * dx,
          uy0 + t * dy,
          w0 * Math.exp(rho * t * S)
        ];
      };
    }

    // General case.
    else {
      var d1 = Math.sqrt(d2),
          b0 = (w1 * w1 - w0 * w0 + rho4 * d2) / (2 * w0 * rho2 * d1),
          b1 = (w1 * w1 - w0 * w0 - rho4 * d2) / (2 * w1 * rho2 * d1),
          r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0),
          r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1);
      S = (r1 - r0) / rho;
      i = function(t) {
        var s = t * S,
            coshr0 = cosh(r0),
            u = w0 / (rho2 * d1) * (coshr0 * tanh(rho * s + r0) - sinh(r0));
        return [
          ux0 + u * dx,
          uy0 + u * dy,
          w0 * coshr0 / cosh(rho * s + r0)
        ];
      };
    }

    i.duration = Math.abs(S) * 1000 * rho / Math.SQRT2;

    return i;
  }

  zoom.rho = function(_) {
    var _1 = Math.max(1e-3, +_), _2 = _1 * _1, _4 = _2 * _2;
    return zoomRho(_1, _2, _4);
  };

  return zoom;
})(Math.SQRT2, 2, 4);

function cubehelix(hue) {
  return (function cubehelixGamma(y) {
    y = +y;

    function cubehelix(start, end) {
      var h = hue((start = cubehelix$1(start)).h, (end = cubehelix$1(end)).h),
          s = nogamma(start.s, end.s),
          l = nogamma(start.l, end.l),
          opacity = nogamma(start.opacity, end.opacity);
      return function(t) {
        start.h = h(t);
        start.s = s(t);
        start.l = l(Math.pow(t, y));
        start.opacity = opacity(t);
        return start + "";
      };
    }

    cubehelix.gamma = cubehelixGamma;

    return cubehelix;
  })(1);
}

cubehelix(hue$1);
cubehelix(nogamma);

// https://d3js.org/d3-timer/ v3.0.2 Copyright 2010-2026 Mike Bostock
var frame = 0, // is an animation frame pending?
    timeout$1 = 0, // is a timeout pending?
    interval$1 = 0, // are any timers active?
    pokeDelay = 1000, // how frequently we check for clock skew
    taskHead,
    taskTail,
    clockLast = 0,
    clockNow = 0,
    clockSkew = 0,
    clock = typeof performance === "object" && performance.now ? performance : Date,
    setFrame = typeof window === "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(f) { setTimeout(f, 17); };

function now() {
  return clockNow || (setFrame(clearNow), clockNow = clock.now() + clockSkew);
}

function clearNow() {
  clockNow = 0;
}

function Timer() {
  this._call =
  this._time =
  this._next = null;
}

Timer.prototype = timer.prototype = {
  constructor: Timer,
  restart: function(callback, delay, time) {
    if (typeof callback !== "function") throw new TypeError("callback is not a function");
    time = (time == null ? now() : +time) + (delay == null ? 0 : +delay);
    if (!this._next && taskTail !== this) {
      if (taskTail) taskTail._next = this;
      else taskHead = this;
      taskTail = this;
    }
    this._call = callback;
    this._time = time;
    sleep();
  },
  stop: function() {
    if (this._call) {
      this._call = null;
      this._time = Infinity;
      sleep();
    }
  }
};

function timer(callback, delay, time) {
  var t = new Timer;
  t.restart(callback, delay, time);
  return t;
}

function timerFlush() {
  now(); // Get the current time, if not already set.
  ++frame; // Pretend we’ve set an alarm, if we haven’t already.
  var t = taskHead, e;
  while (t) {
    if ((e = clockNow - t._time) >= 0) t._call.call(undefined, e);
    t = t._next;
  }
  --frame;
}

function wake() {
  clockNow = (clockLast = clock.now()) + clockSkew;
  frame = timeout$1 = 0;
  try {
    timerFlush();
  } finally {
    frame = 0;
    nap();
    clockNow = 0;
  }
}

function poke() {
  var now = clock.now(), delay = now - clockLast;
  if (delay > pokeDelay) clockSkew -= delay, clockLast = now;
}

function nap() {
  var t0, t1 = taskHead, t2, time = Infinity;
  while (t1) {
    if (t1._call) {
      if (time > t1._time) time = t1._time;
      t0 = t1, t1 = t1._next;
    } else {
      t2 = t1._next, t1._next = null;
      t1 = t0 ? t0._next = t2 : taskHead = t2;
    }
  }
  taskTail = t0;
  sleep(time);
}

function sleep(time) {
  if (frame) return; // Soonest alarm already set, or will be.
  if (timeout$1) timeout$1 = clearTimeout(timeout$1);
  var delay = time - clockNow; // Strictly less than if we recomputed clockNow.
  if (delay > 24) {
    if (time < Infinity) timeout$1 = setTimeout(wake, Math.ceil(time - clock.now() - clockSkew) + 1);
    if (interval$1) interval$1 = clearInterval(interval$1);
  } else {
    if (!interval$1) clockLast = clock.now(), interval$1 = setInterval(poke, pokeDelay);
    frame = 1, setFrame(wake);
  }
}

function timeout(callback, delay, time) {
  var t = new Timer;
  delay = delay == null ? 0 : +delay;
  t.restart(elapsed => {
    t.stop();
    callback(elapsed + delay);
  }, delay, time);
  return t;
}

// https://d3js.org/d3-ease/ v3.0.2 Copyright 2010-2026 Mike Bostock, 2001 Robert Penner

function cubicInOut(t) {
  return ((t *= 2) <= 1 ? t * t * t : (t -= 2) * t * t + 2) / 2;
}

var exponent = 3;

((function custom(e) {
  e = +e;

  function polyIn(t) {
    return Math.pow(t, e);
  }

  polyIn.exponent = custom;

  return polyIn;
}))(exponent);

((function custom(e) {
  e = +e;

  function polyOut(t) {
    return 1 - Math.pow(1 - t, e);
  }

  polyOut.exponent = custom;

  return polyOut;
}))(exponent);

((function custom(e) {
  e = +e;

  function polyInOut(t) {
    return ((t *= 2) <= 1 ? Math.pow(t, e) : 2 - Math.pow(2 - t, e)) / 2;
  }

  polyInOut.exponent = custom;

  return polyInOut;
}))(exponent);

// tpmt is two power minus ten times t scaled to [0,1]
function tpmt(x) {
  return (Math.pow(2, -10 * x) - 0.0009765625) * 1.0009775171065494;
}

var overshoot = 1.70158;

((function custom(s) {
  s = +s;

  function backIn(t) {
    return (t = +t) * t * (s * (t - 1) + t);
  }

  backIn.overshoot = custom;

  return backIn;
}))(overshoot);

((function custom(s) {
  s = +s;

  function backOut(t) {
    return --t * t * ((t + 1) * s + t) + 1;
  }

  backOut.overshoot = custom;

  return backOut;
}))(overshoot);

((function custom(s) {
  s = +s;

  function backInOut(t) {
    return ((t *= 2) < 1 ? t * t * ((s + 1) * t - s) : (t -= 2) * t * ((s + 1) * t + s) + 2) / 2;
  }

  backInOut.overshoot = custom;

  return backInOut;
}))(overshoot);

var tau = 2 * Math.PI,
    amplitude = 1,
    period = 0.3;

((function custom(a, p) {
  var s = Math.asin(1 / (a = Math.max(1, a))) * (p /= tau);

  function elasticIn(t) {
    return a * tpmt(-(--t)) * Math.sin((s - t) / p);
  }

  elasticIn.amplitude = function(a) { return custom(a, p * tau); };
  elasticIn.period = function(p) { return custom(a, p); };

  return elasticIn;
}))(amplitude, period);

((function custom(a, p) {
  var s = Math.asin(1 / (a = Math.max(1, a))) * (p /= tau);

  function elasticOut(t) {
    return 1 - a * tpmt(t = +t) * Math.sin((t + s) / p);
  }

  elasticOut.amplitude = function(a) { return custom(a, p * tau); };
  elasticOut.period = function(p) { return custom(a, p); };

  return elasticOut;
}))(amplitude, period);

((function custom(a, p) {
  var s = Math.asin(1 / (a = Math.max(1, a))) * (p /= tau);

  function elasticInOut(t) {
    return ((t = t * 2 - 1) < 0
        ? a * tpmt(-t) * Math.sin((s - t) / p)
        : 2 - a * tpmt(t) * Math.sin((s + t) / p)) / 2;
  }

  elasticInOut.amplitude = function(a) { return custom(a, p * tau); };
  elasticInOut.period = function(p) { return custom(a, p); };

  return elasticInOut;
}))(amplitude, period);

// https://d3js.org/d3-transition/ v3.0.2 Copyright 2010-2026 Mike Bostock

var emptyOn = dispatch("start", "end", "cancel", "interrupt");
var emptyTween = [];

var CREATED = 0;
var SCHEDULED = 1;
var STARTING = 2;
var STARTED = 3;
var RUNNING = 4;
var ENDING = 5;
var ENDED = 6;

function schedule(node, name, id, index, group, timing) {
  var schedules = node.__transition;
  if (!schedules) node.__transition = {};
  else if (id in schedules) return;
  create(node, id, {
    name: name,
    index: index, // For context during callback.
    group: group, // For context during callback.
    on: emptyOn,
    tween: emptyTween,
    time: timing.time,
    delay: timing.delay,
    duration: timing.duration,
    ease: timing.ease,
    timer: null,
    state: CREATED
  });
}

function init(node, id) {
  var schedule = get(node, id);
  if (schedule.state > CREATED) throw new Error("too late; already scheduled");
  return schedule;
}

function set(node, id) {
  var schedule = get(node, id);
  if (schedule.state > STARTED) throw new Error("too late; already running");
  return schedule;
}

function get(node, id) {
  var schedule = node.__transition;
  if (!schedule || !(schedule = schedule[id])) throw new Error("transition not found");
  return schedule;
}

function create(node, id, self) {
  var schedules = node.__transition,
      tween;

  // Initialize the self timer when the transition is created.
  // Note the actual delay is not known until the first callback!
  schedules[id] = self;
  self.timer = timer(schedule, 0, self.time);

  function schedule(elapsed) {
    self.state = SCHEDULED;
    self.timer.restart(start, self.delay, self.time);

    // If the elapsed delay is less than our first sleep, start immediately.
    if (self.delay <= elapsed) start(elapsed - self.delay);
  }

  function start(elapsed) {
    var i, j, n, o;

    // If the state is not SCHEDULED, then we previously errored on start.
    if (self.state !== SCHEDULED) return stop();

    for (i in schedules) {
      o = schedules[i];
      if (o.name !== self.name) continue;

      // While this element already has a starting transition during this frame,
      // defer starting an interrupting transition until that transition has a
      // chance to tick (and possibly end); see d3/d3-transition#54!
      if (o.state === STARTED) return timeout(start);

      // Interrupt the active transition, if any.
      if (o.state === RUNNING) {
        o.state = ENDED;
        o.timer.stop();
        o.on.call("interrupt", node, node.__data__, o.index, o.group);
        delete schedules[i];
      }

      // Cancel any pre-empted transitions.
      else if (+i < id) {
        o.state = ENDED;
        o.timer.stop();
        o.on.call("cancel", node, node.__data__, o.index, o.group);
        delete schedules[i];
      }
    }

    // Defer the first tick to end of the current frame; see d3/d3#1576.
    // Note the transition may be canceled after start and before the first tick!
    // Note this must be scheduled before the start event; see d3/d3-transition#16!
    // Assuming this is successful, subsequent callbacks go straight to tick.
    timeout(function() {
      if (self.state === STARTED) {
        self.state = RUNNING;
        self.timer.restart(tick, self.delay, self.time);
        tick(elapsed);
      }
    });

    // Dispatch the start event.
    // Note this must be done before the tween are initialized.
    self.state = STARTING;
    self.on.call("start", node, node.__data__, self.index, self.group);
    if (self.state !== STARTING) return; // interrupted
    self.state = STARTED;

    // Initialize the tween, deleting null tween.
    tween = new Array(n = self.tween.length);
    for (i = 0, j = -1; i < n; ++i) {
      if (o = self.tween[i].value.call(node, node.__data__, self.index, self.group)) {
        tween[++j] = o;
      }
    }
    tween.length = j + 1;
  }

  function tick(elapsed) {
    var t = elapsed < self.duration ? self.ease.call(null, elapsed / self.duration) : (self.timer.restart(stop), self.state = ENDING, 1),
        i = -1,
        n = tween.length;

    while (++i < n) {
      tween[i].call(node, t);
    }

    // Dispatch the end event.
    if (self.state === ENDING) {
      self.on.call("end", node, node.__data__, self.index, self.group);
      stop();
    }
  }

  function stop() {
    self.state = ENDED;
    self.timer.stop();
    delete schedules[id];
    for (var i in schedules) return;
    delete node.__transition;
  }
}

function interrupt(node, name) {
  var schedules = node.__transition,
      schedule,
      active,
      empty = true,
      i;

  if (!schedules) return;

  name = name == null ? null : name + "";

  for (i in schedules) {
    if ((schedule = schedules[i]).name !== name) { empty = false; continue; }
    active = schedule.state > STARTING && schedule.state < ENDING;
    schedule.state = ENDED;
    schedule.timer.stop();
    schedule.on.call(active ? "interrupt" : "cancel", node, node.__data__, schedule.index, schedule.group);
    delete schedules[i];
  }

  if (empty) delete node.__transition;
}

function selection_interrupt(name) {
  return this.each(function() {
    interrupt(this, name);
  });
}

function tweenRemove(id, name) {
  var tween0, tween1;
  return function() {
    var schedule = set(this, id),
        tween = schedule.tween;

    // If this node shared tween with the previous node,
    // just assign the updated shared tween and we’re done!
    // Otherwise, copy-on-write.
    if (tween !== tween0) {
      tween1 = tween0 = tween;
      for (var i = 0, n = tween1.length; i < n; ++i) {
        if (tween1[i].name === name) {
          tween1 = tween1.slice();
          tween1.splice(i, 1);
          break;
        }
      }
    }

    schedule.tween = tween1;
  };
}

function tweenFunction(id, name, value) {
  var tween0, tween1;
  if (typeof value !== "function") throw new Error;
  return function() {
    var schedule = set(this, id),
        tween = schedule.tween;

    // If this node shared tween with the previous node,
    // just assign the updated shared tween and we’re done!
    // Otherwise, copy-on-write.
    if (tween !== tween0) {
      tween1 = (tween0 = tween).slice();
      for (var t = {name: name, value: value}, i = 0, n = tween1.length; i < n; ++i) {
        if (tween1[i].name === name) {
          tween1[i] = t;
          break;
        }
      }
      if (i === n) tween1.push(t);
    }

    schedule.tween = tween1;
  };
}

function transition_tween(name, value) {
  var id = this._id;

  name += "";

  if (arguments.length < 2) {
    var tween = get(this.node(), id).tween;
    for (var i = 0, n = tween.length, t; i < n; ++i) {
      if ((t = tween[i]).name === name) {
        return t.value;
      }
    }
    return null;
  }

  return this.each((value == null ? tweenRemove : tweenFunction)(id, name, value));
}

function tweenValue(transition, name, value) {
  var id = transition._id;

  transition.each(function() {
    var schedule = set(this, id);
    (schedule.value || (schedule.value = {}))[name] = value.apply(this, arguments);
  });

  return function(node) {
    return get(node, id).value[name];
  };
}

function interpolate(a, b) {
  var c;
  return (typeof b === "number" ? number
      : b instanceof color ? rgb
      : (c = color(b)) ? (b = c, rgb)
      : string)(a, b);
}

function attrRemove(name) {
  return function() {
    this.removeAttribute(name);
  };
}

function attrRemoveNS(fullname) {
  return function() {
    this.removeAttributeNS(fullname.space, fullname.local);
  };
}

function attrConstant(name, interpolate, value1) {
  var string00,
      string1 = value1 + "",
      interpolate0;
  return function() {
    var string0 = this.getAttribute(name);
    return string0 === string1 ? null
        : string0 === string00 ? interpolate0
        : interpolate0 = interpolate(string00 = string0, value1);
  };
}

function attrConstantNS(fullname, interpolate, value1) {
  var string00,
      string1 = value1 + "",
      interpolate0;
  return function() {
    var string0 = this.getAttributeNS(fullname.space, fullname.local);
    return string0 === string1 ? null
        : string0 === string00 ? interpolate0
        : interpolate0 = interpolate(string00 = string0, value1);
  };
}

function attrFunction(name, interpolate, value) {
  var string00,
      string10,
      interpolate0;
  return function() {
    var string0, value1 = value(this), string1;
    if (value1 == null) return void this.removeAttribute(name);
    string0 = this.getAttribute(name);
    string1 = value1 + "";
    return string0 === string1 ? null
        : string0 === string00 && string1 === string10 ? interpolate0
        : (string10 = string1, interpolate0 = interpolate(string00 = string0, value1));
  };
}

function attrFunctionNS(fullname, interpolate, value) {
  var string00,
      string10,
      interpolate0;
  return function() {
    var string0, value1 = value(this), string1;
    if (value1 == null) return void this.removeAttributeNS(fullname.space, fullname.local);
    string0 = this.getAttributeNS(fullname.space, fullname.local);
    string1 = value1 + "";
    return string0 === string1 ? null
        : string0 === string00 && string1 === string10 ? interpolate0
        : (string10 = string1, interpolate0 = interpolate(string00 = string0, value1));
  };
}

function transition_attr(name, value) {
  var fullname = namespace(name), i = fullname === "transform" ? interpolateTransformSvg : interpolate;
  return this.attrTween(name, typeof value === "function"
      ? (fullname.local ? attrFunctionNS : attrFunction)(fullname, i, tweenValue(this, "attr." + name, value))
      : value == null ? (fullname.local ? attrRemoveNS : attrRemove)(fullname)
      : (fullname.local ? attrConstantNS : attrConstant)(fullname, i, value));
}

function attrInterpolate(name, i) {
  return function(t) {
    this.setAttribute(name, i.call(this, t));
  };
}

function attrInterpolateNS(fullname, i) {
  return function(t) {
    this.setAttributeNS(fullname.space, fullname.local, i.call(this, t));
  };
}

function attrTweenNS(fullname, value) {
  var t0, i0;
  function tween() {
    var i = value.apply(this, arguments);
    if (i !== i0) t0 = (i0 = i) && attrInterpolateNS(fullname, i);
    return t0;
  }
  tween._value = value;
  return tween;
}

function attrTween(name, value) {
  var t0, i0;
  function tween() {
    var i = value.apply(this, arguments);
    if (i !== i0) t0 = (i0 = i) && attrInterpolate(name, i);
    return t0;
  }
  tween._value = value;
  return tween;
}

function transition_attrTween(name, value) {
  var key = "attr." + name;
  if (arguments.length < 2) return (key = this.tween(key)) && key._value;
  if (value == null) return this.tween(key, null);
  if (typeof value !== "function") throw new Error;
  var fullname = namespace(name);
  return this.tween(key, (fullname.local ? attrTweenNS : attrTween)(fullname, value));
}

function delayFunction(id, value) {
  return function() {
    init(this, id).delay = +value.apply(this, arguments);
  };
}

function delayConstant(id, value) {
  return value = +value, function() {
    init(this, id).delay = value;
  };
}

function transition_delay(value) {
  var id = this._id;

  return arguments.length
      ? this.each((typeof value === "function"
          ? delayFunction
          : delayConstant)(id, value))
      : get(this.node(), id).delay;
}

function durationFunction(id, value) {
  return function() {
    set(this, id).duration = +value.apply(this, arguments);
  };
}

function durationConstant(id, value) {
  return value = +value, function() {
    set(this, id).duration = value;
  };
}

function transition_duration(value) {
  var id = this._id;

  return arguments.length
      ? this.each((typeof value === "function"
          ? durationFunction
          : durationConstant)(id, value))
      : get(this.node(), id).duration;
}

function easeConstant(id, value) {
  if (typeof value !== "function") throw new Error;
  return function() {
    set(this, id).ease = value;
  };
}

function transition_ease(value) {
  var id = this._id;

  return arguments.length
      ? this.each(easeConstant(id, value))
      : get(this.node(), id).ease;
}

function easeVarying(id, value) {
  return function() {
    var v = value.apply(this, arguments);
    if (typeof v !== "function") throw new Error;
    set(this, id).ease = v;
  };
}

function transition_easeVarying(value) {
  if (typeof value !== "function") throw new Error;
  return this.each(easeVarying(this._id, value));
}

function transition_filter(match) {
  if (typeof match !== "function") match = matcher(match);

  for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, subgroup = subgroups[j] = [], node, i = 0; i < n; ++i) {
      if ((node = group[i]) && match.call(node, node.__data__, i, group)) {
        subgroup.push(node);
      }
    }
  }

  return new Transition(subgroups, this._parents, this._name, this._id);
}

function transition_merge(transition) {
  if (transition._id !== this._id) throw new Error;

  for (var groups0 = this._groups, groups1 = transition._groups, m0 = groups0.length, m1 = groups1.length, m = Math.min(m0, m1), merges = new Array(m0), j = 0; j < m; ++j) {
    for (var group0 = groups0[j], group1 = groups1[j], n = group0.length, merge = merges[j] = new Array(n), node, i = 0; i < n; ++i) {
      if (node = group0[i] || group1[i]) {
        merge[i] = node;
      }
    }
  }

  for (; j < m0; ++j) {
    merges[j] = groups0[j];
  }

  return new Transition(merges, this._parents, this._name, this._id);
}

function start(name) {
  return (name + "").trim().split(/^|\s+/).every(function(t) {
    var i = t.indexOf(".");
    if (i >= 0) t = t.slice(0, i);
    return !t || t === "start";
  });
}

function onFunction(id, name, listener) {
  var on0, on1, sit = start(name) ? init : set;
  return function() {
    var schedule = sit(this, id),
        on = schedule.on;

    // If this node shared a dispatch with the previous node,
    // just assign the updated shared dispatch and we’re done!
    // Otherwise, copy-on-write.
    if (on !== on0) (on1 = (on0 = on).copy()).on(name, listener);

    schedule.on = on1;
  };
}

function transition_on(name, listener) {
  var id = this._id;

  return arguments.length < 2
      ? get(this.node(), id).on.on(name)
      : this.each(onFunction(id, name, listener));
}

function removeFunction(id) {
  return function() {
    var parent = this.parentNode;
    for (var i in this.__transition) if (+i !== id) return;
    if (parent) parent.removeChild(this);
  };
}

function transition_remove() {
  return this.on("end.remove", removeFunction(this._id));
}

function transition_select(select) {
  var name = this._name,
      id = this._id;

  if (typeof select !== "function") select = selector(select);

  for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, subgroup = subgroups[j] = new Array(n), node, subnode, i = 0; i < n; ++i) {
      if ((node = group[i]) && (subnode = select.call(node, node.__data__, i, group))) {
        if ("__data__" in node) subnode.__data__ = node.__data__;
        subgroup[i] = subnode;
        schedule(subgroup[i], name, id, i, subgroup, get(node, id));
      }
    }
  }

  return new Transition(subgroups, this._parents, name, id);
}

function transition_selectAll(select) {
  var name = this._name,
      id = this._id;

  if (typeof select !== "function") select = selectorAll(select);

  for (var groups = this._groups, m = groups.length, subgroups = [], parents = [], j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) {
      if (node = group[i]) {
        for (var children = select.call(node, node.__data__, i, group), child, inherit = get(node, id), k = 0, l = children.length; k < l; ++k) {
          if (child = children[k]) {
            schedule(child, name, id, k, children, inherit);
          }
        }
        subgroups.push(children);
        parents.push(node);
      }
    }
  }

  return new Transition(subgroups, parents, name, id);
}

var Selection = selection.prototype.constructor;

function transition_selection() {
  return new Selection(this._groups, this._parents);
}

function styleNull(name, interpolate) {
  var string00,
      string10,
      interpolate0;
  return function() {
    var string0 = styleValue(this, name),
        string1 = (this.style.removeProperty(name), styleValue(this, name));
    return string0 === string1 ? null
        : string0 === string00 && string1 === string10 ? interpolate0
        : interpolate0 = interpolate(string00 = string0, string10 = string1);
  };
}

function styleRemove(name) {
  return function() {
    this.style.removeProperty(name);
  };
}

function styleConstant(name, interpolate, value1) {
  var string00,
      string1 = value1 + "",
      interpolate0;
  return function() {
    var string0 = styleValue(this, name);
    return string0 === string1 ? null
        : string0 === string00 ? interpolate0
        : interpolate0 = interpolate(string00 = string0, value1);
  };
}

function styleFunction(name, interpolate, value) {
  var string00,
      string10,
      interpolate0;
  return function() {
    var string0 = styleValue(this, name),
        value1 = value(this),
        string1 = value1 + "";
    if (value1 == null) string1 = value1 = (this.style.removeProperty(name), styleValue(this, name));
    return string0 === string1 ? null
        : string0 === string00 && string1 === string10 ? interpolate0
        : (string10 = string1, interpolate0 = interpolate(string00 = string0, value1));
  };
}

function styleMaybeRemove(id, name) {
  var on0, on1, listener0, key = "style." + name, event = "end." + key, remove;
  return function() {
    var schedule = set(this, id),
        on = schedule.on,
        listener = schedule.value[key] == null ? remove || (remove = styleRemove(name)) : undefined;

    // If this node shared a dispatch with the previous node,
    // just assign the updated shared dispatch and we’re done!
    // Otherwise, copy-on-write.
    if (on !== on0 || listener0 !== listener) (on1 = (on0 = on).copy()).on(event, listener0 = listener);

    schedule.on = on1;
  };
}

function transition_style(name, value, priority) {
  var i = (name += "") === "transform" ? interpolateTransformCss : interpolate;
  return value == null ? this
      .styleTween(name, styleNull(name, i))
      .on("end.style." + name, styleRemove(name))
    : typeof value === "function" ? this
      .styleTween(name, styleFunction(name, i, tweenValue(this, "style." + name, value)))
      .each(styleMaybeRemove(this._id, name))
    : this
      .styleTween(name, styleConstant(name, i, value), priority)
      .on("end.style." + name, null);
}

function styleInterpolate(name, i, priority) {
  return function(t) {
    this.style.setProperty(name, i.call(this, t), priority);
  };
}

function styleTween(name, value, priority) {
  var t, i0;
  function tween() {
    var i = value.apply(this, arguments);
    if (i !== i0) t = (i0 = i) && styleInterpolate(name, i, priority);
    return t;
  }
  tween._value = value;
  return tween;
}

function transition_styleTween(name, value, priority) {
  var key = "style." + (name += "");
  if (arguments.length < 2) return (key = this.tween(key)) && key._value;
  if (value == null) return this.tween(key, null);
  if (typeof value !== "function") throw new Error;
  return this.tween(key, styleTween(name, value, priority == null ? "" : priority));
}

function textConstant(value) {
  return function() {
    this.textContent = value;
  };
}

function textFunction(value) {
  return function() {
    var value1 = value(this);
    this.textContent = value1 == null ? "" : value1;
  };
}

function transition_text(value) {
  return this.tween("text", typeof value === "function"
      ? textFunction(tweenValue(this, "text", value))
      : textConstant(value == null ? "" : value + ""));
}

function textInterpolate(i) {
  return function(t) {
    this.textContent = i.call(this, t);
  };
}

function textTween(value) {
  var t0, i0;
  function tween() {
    var i = value.apply(this, arguments);
    if (i !== i0) t0 = (i0 = i) && textInterpolate(i);
    return t0;
  }
  tween._value = value;
  return tween;
}

function transition_textTween(value) {
  var key = "text";
  if (arguments.length < 1) return (key = this.tween(key)) && key._value;
  if (value == null) return this.tween(key, null);
  if (typeof value !== "function") throw new Error;
  return this.tween(key, textTween(value));
}

function transition_transition() {
  var name = this._name,
      id0 = this._id,
      id1 = newId();

  for (var groups = this._groups, m = groups.length, j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) {
      if (node = group[i]) {
        var inherit = get(node, id0);
        schedule(node, name, id1, i, group, {
          time: inherit.time + inherit.delay + inherit.duration,
          delay: 0,
          duration: inherit.duration,
          ease: inherit.ease
        });
      }
    }
  }

  return new Transition(groups, this._parents, name, id1);
}

function transition_end() {
  var on0, on1, that = this, id = that._id, size = that.size();
  return new Promise(function(resolve, reject) {
    var cancel = {value: reject},
        end = {value: function() { if (--size === 0) resolve(); }};

    that.each(function() {
      var schedule = set(this, id),
          on = schedule.on;

      // If this node shared a dispatch with the previous node,
      // just assign the updated shared dispatch and we’re done!
      // Otherwise, copy-on-write.
      if (on !== on0) {
        on1 = (on0 = on).copy();
        on1._.cancel.push(cancel);
        on1._.interrupt.push(cancel);
        on1._.end.push(end);
      }

      schedule.on = on1;
    });

    // The selection was empty, resolve end immediately
    if (size === 0) resolve();
  });
}

var id = 0;

function Transition(groups, parents, name, id) {
  this._groups = groups;
  this._parents = parents;
  this._name = name;
  this._id = id;
}

function newId() {
  return ++id;
}

var selection_prototype = selection.prototype;

Transition.prototype = {
  constructor: Transition,
  select: transition_select,
  selectAll: transition_selectAll,
  selectChild: selection_prototype.selectChild,
  selectChildren: selection_prototype.selectChildren,
  filter: transition_filter,
  merge: transition_merge,
  selection: transition_selection,
  transition: transition_transition,
  call: selection_prototype.call,
  nodes: selection_prototype.nodes,
  node: selection_prototype.node,
  size: selection_prototype.size,
  empty: selection_prototype.empty,
  each: selection_prototype.each,
  on: transition_on,
  attr: transition_attr,
  attrTween: transition_attrTween,
  style: transition_style,
  styleTween: transition_styleTween,
  text: transition_text,
  textTween: transition_textTween,
  remove: transition_remove,
  tween: transition_tween,
  delay: transition_delay,
  duration: transition_duration,
  ease: transition_ease,
  easeVarying: transition_easeVarying,
  end: transition_end,
  [Symbol.iterator]: selection_prototype[Symbol.iterator]
};

var defaultTiming = {
  time: null, // Set on use.
  delay: 0,
  duration: 250,
  ease: cubicInOut
};

function inherit(node, id) {
  var timing;
  while (!(timing = node.__transition) || !(timing = timing[id])) {
    if (!(node = node.parentNode)) {
      throw new Error(`transition ${id} not found`);
    }
  }
  return timing;
}

function selection_transition(name) {
  var id,
      timing;

  if (name instanceof Transition) {
    id = name._id, name = name._name;
  } else {
    id = newId(), (timing = defaultTiming).time = now(), name = name == null ? null : name + "";
  }

  for (var groups = this._groups, m = groups.length, j = 0; j < m; ++j) {
    for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) {
      if (node = group[i]) {
        schedule(node, name, id, i, group, timing || inherit(node, id));
      }
    }
  }

  return new Transition(groups, this._parents, name, id);
}

selection.prototype.interrupt = selection_interrupt;
selection.prototype.transition = selection_transition;

// https://d3js.org/d3-zoom/ v3.0.1 Copyright 2010-2026 Mike Bostock

var constant = x => () => x;

function ZoomEvent(type, {
  sourceEvent,
  target,
  transform,
  dispatch
}) {
  Object.defineProperties(this, {
    type: {value: type, enumerable: true, configurable: true},
    sourceEvent: {value: sourceEvent, enumerable: true, configurable: true},
    target: {value: target, enumerable: true, configurable: true},
    transform: {value: transform, enumerable: true, configurable: true},
    _: {value: dispatch}
  });
}

function Transform(k, x, y) {
  this.k = k;
  this.x = x;
  this.y = y;
}

Transform.prototype = {
  constructor: Transform,
  scale: function(k) {
    return k === 1 ? this : new Transform(this.k * k, this.x, this.y);
  },
  translate: function(x, y) {
    return x === 0 & y === 0 ? this : new Transform(this.k, this.x + this.k * x, this.y + this.k * y);
  },
  apply: function(point) {
    return [point[0] * this.k + this.x, point[1] * this.k + this.y];
  },
  applyX: function(x) {
    return x * this.k + this.x;
  },
  applyY: function(y) {
    return y * this.k + this.y;
  },
  invert: function(location) {
    return [(location[0] - this.x) / this.k, (location[1] - this.y) / this.k];
  },
  invertX: function(x) {
    return (x - this.x) / this.k;
  },
  invertY: function(y) {
    return (y - this.y) / this.k;
  },
  rescaleX: function(x) {
    return x.copy().domain(x.range().map(this.invertX, this).map(x.invert, x));
  },
  rescaleY: function(y) {
    return y.copy().domain(y.range().map(this.invertY, this).map(y.invert, y));
  },
  toString: function() {
    return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
  }
};

var identity$1 = new Transform(1, 0, 0);

transform.prototype = Transform.prototype;

function transform(node) {
  while (!node.__zoom) if (!(node = node.parentNode)) return identity$1;
  return node.__zoom;
}

function nopropagation(event) {
  event.stopImmediatePropagation();
}

function noevent(event) {
  event.preventDefault();
  event.stopImmediatePropagation();
}

// Ignore right-click, since that should open the context menu.
// except for pinch-to-zoom, which is sent as a wheel+ctrlKey event
function defaultFilter(event) {
  return (!event.ctrlKey || event.type === 'wheel') && !event.button;
}

function defaultExtent() {
  var e = this;
  if (e instanceof SVGElement) {
    e = e.ownerSVGElement || e;
    if (e.hasAttribute("viewBox")) {
      e = e.viewBox.baseVal;
      return [[e.x, e.y], [e.x + e.width, e.y + e.height]];
    }
    return [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]];
  }
  return [[0, 0], [e.clientWidth, e.clientHeight]];
}

function defaultTransform() {
  return this.__zoom || identity$1;
}

function defaultWheelDelta(event) {
  return -event.deltaY * (event.deltaMode === 1 ? 0.05 : event.deltaMode ? 1 : 0.002) * (event.ctrlKey ? 10 : 1);
}

function defaultTouchable() {
  return navigator.maxTouchPoints || ("ontouchstart" in this);
}

function defaultConstrain(transform, extent, translateExtent) {
  var dx0 = transform.invertX(extent[0][0]) - translateExtent[0][0],
      dx1 = transform.invertX(extent[1][0]) - translateExtent[1][0],
      dy0 = transform.invertY(extent[0][1]) - translateExtent[0][1],
      dy1 = transform.invertY(extent[1][1]) - translateExtent[1][1];
  return transform.translate(
    dx1 > dx0 ? (dx0 + dx1) / 2 : Math.min(0, dx0) || Math.max(0, dx1),
    dy1 > dy0 ? (dy0 + dy1) / 2 : Math.min(0, dy0) || Math.max(0, dy1)
  );
}

function zoom() {
  var filter = defaultFilter,
      extent = defaultExtent,
      constrain = defaultConstrain,
      wheelDelta = defaultWheelDelta,
      touchable = defaultTouchable,
      scaleExtent = [0, Infinity],
      translateExtent = [[-Infinity, -Infinity], [Infinity, Infinity]],
      duration = 250,
      interpolate = zoom$1,
      listeners = dispatch("start", "zoom", "end"),
      touchstarting,
      touchfirst,
      touchending,
      touchDelay = 500,
      wheelDelay = 150,
      clickDistance2 = 0,
      tapDistance = 10;

  function zoom(selection) {
    selection
        .property("__zoom", defaultTransform)
        .on("wheel.zoom", wheeled, {passive: false})
        .on("mousedown.zoom", mousedowned)
        .on("dblclick.zoom", dblclicked)
      .filter(touchable)
        .on("touchstart.zoom", touchstarted)
        .on("touchmove.zoom", touchmoved)
        .on("touchend.zoom touchcancel.zoom", touchended)
        .style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }

  zoom.transform = function(collection, transform, point, event) {
    var selection = collection.selection ? collection.selection() : collection;
    selection.property("__zoom", defaultTransform);
    if (collection !== selection) {
      schedule(collection, transform, point, event);
    } else {
      selection.interrupt().each(function() {
        gesture(this, arguments)
          .event(event)
          .start()
          .zoom(null, typeof transform === "function" ? transform.apply(this, arguments) : transform)
          .end();
      });
    }
  };

  zoom.scaleBy = function(selection, k, p, event) {
    zoom.scaleTo(selection, function() {
      var k0 = this.__zoom.k,
          k1 = typeof k === "function" ? k.apply(this, arguments) : k;
      return k0 * k1;
    }, p, event);
  };

  zoom.scaleTo = function(selection, k, p, event) {
    zoom.transform(selection, function() {
      var e = extent.apply(this, arguments),
          t0 = this.__zoom,
          p0 = p == null ? centroid(e) : typeof p === "function" ? p.apply(this, arguments) : p,
          p1 = t0.invert(p0),
          k1 = typeof k === "function" ? k.apply(this, arguments) : k;
      return constrain(translate(scale(t0, k1), p0, p1), e, translateExtent);
    }, p, event);
  };

  zoom.translateBy = function(selection, x, y, event) {
    zoom.transform(selection, function() {
      return constrain(this.__zoom.translate(
        typeof x === "function" ? x.apply(this, arguments) : x,
        typeof y === "function" ? y.apply(this, arguments) : y
      ), extent.apply(this, arguments), translateExtent);
    }, null, event);
  };

  zoom.translateTo = function(selection, x, y, p, event) {
    zoom.transform(selection, function() {
      var e = extent.apply(this, arguments),
          t = this.__zoom,
          p0 = p == null ? centroid(e) : typeof p === "function" ? p.apply(this, arguments) : p;
      return constrain(identity$1.translate(p0[0], p0[1]).scale(t.k).translate(
        typeof x === "function" ? -x.apply(this, arguments) : -x,
        typeof y === "function" ? -y.apply(this, arguments) : -y
      ), e, translateExtent);
    }, p, event);
  };

  function scale(transform, k) {
    k = Math.max(scaleExtent[0], Math.min(scaleExtent[1], k));
    return k === transform.k ? transform : new Transform(k, transform.x, transform.y);
  }

  function translate(transform, p0, p1) {
    var x = p0[0] - p1[0] * transform.k, y = p0[1] - p1[1] * transform.k;
    return x === transform.x && y === transform.y ? transform : new Transform(transform.k, x, y);
  }

  function centroid(extent) {
    return [(+extent[0][0] + +extent[1][0]) / 2, (+extent[0][1] + +extent[1][1]) / 2];
  }

  function schedule(transition, transform, point, event) {
    transition
        .on("start.zoom", function() { gesture(this, arguments).event(event).start(); })
        .on("interrupt.zoom end.zoom", function() { gesture(this, arguments).event(event).end(); })
        .tween("zoom", function() {
          var that = this,
              args = arguments,
              g = gesture(that, args).event(event),
              e = extent.apply(that, args),
              p = point == null ? centroid(e) : typeof point === "function" ? point.apply(that, args) : point,
              w = Math.max(e[1][0] - e[0][0], e[1][1] - e[0][1]),
              a = that.__zoom,
              b = typeof transform === "function" ? transform.apply(that, args) : transform,
              i = interpolate(a.invert(p).concat(w / a.k), b.invert(p).concat(w / b.k));
          return function(t) {
            if (t === 1) t = b; // Avoid rounding error on end.
            else { var l = i(t), k = w / l[2]; t = new Transform(k, p[0] - l[0] * k, p[1] - l[1] * k); }
            g.zoom(null, t);
          };
        });
  }

  function gesture(that, args, clean) {
    return (!clean && that.__zooming) || new Gesture(that, args);
  }

  function Gesture(that, args) {
    this.that = that;
    this.args = args;
    this.active = 0;
    this.sourceEvent = null;
    this.extent = extent.apply(that, args);
    this.taps = 0;
  }

  Gesture.prototype = {
    event: function(event) {
      if (event) this.sourceEvent = event;
      return this;
    },
    start: function() {
      if (++this.active === 1) {
        this.that.__zooming = this;
        this.emit("start");
      }
      return this;
    },
    zoom: function(key, transform) {
      if (this.mouse && key !== "mouse") this.mouse[1] = transform.invert(this.mouse[0]);
      if (this.touch0 && key !== "touch") this.touch0[1] = transform.invert(this.touch0[0]);
      if (this.touch1 && key !== "touch") this.touch1[1] = transform.invert(this.touch1[0]);
      this.that.__zoom = transform;
      this.emit("zoom");
      return this;
    },
    end: function() {
      if (--this.active === 0) {
        delete this.that.__zooming;
        this.emit("end");
      }
      return this;
    },
    emit: function(type) {
      var d = select(this.that).datum();
      listeners.call(
        type,
        this.that,
        new ZoomEvent(type, {
          sourceEvent: this.sourceEvent,
          target: zoom,
          transform: this.that.__zoom,
          dispatch: listeners
        }),
        d
      );
    }
  };

  function wheeled(event, ...args) {
    if (!filter.apply(this, arguments)) return;
    var g = gesture(this, args).event(event),
        t = this.__zoom,
        k = Math.max(scaleExtent[0], Math.min(scaleExtent[1], t.k * Math.pow(2, wheelDelta.apply(this, arguments)))),
        p = pointer(event);

    // If the mouse is in the same location as before, reuse it.
    // If there were recent wheel events, reset the wheel idle timeout.
    if (g.wheel) {
      if (g.mouse[0][0] !== p[0] || g.mouse[0][1] !== p[1]) {
        g.mouse[1] = t.invert(g.mouse[0] = p);
      }
      clearTimeout(g.wheel);
    }

    // If this wheel event won’t trigger a transform change, ignore it.
    else if (t.k === k) return;

    // Otherwise, capture the mouse point and location at the start.
    else {
      g.mouse = [p, t.invert(p)];
      interrupt(this);
      g.start();
    }

    noevent(event);
    g.wheel = setTimeout(wheelidled, wheelDelay);
    g.zoom("mouse", constrain(translate(scale(t, k), g.mouse[0], g.mouse[1]), g.extent, translateExtent));

    function wheelidled() {
      g.wheel = null;
      g.end();
    }
  }

  function mousedowned(event, ...args) {
    if (touchending || !filter.apply(this, arguments)) return;
    var currentTarget = event.currentTarget,
        g = gesture(this, args, true).event(event),
        v = select(event.view).on("mousemove.zoom", mousemoved, true).on("mouseup.zoom", mouseupped, true),
        p = pointer(event, currentTarget),
        x0 = event.clientX,
        y0 = event.clientY;

    nodrag(event.view);
    nopropagation(event);
    g.mouse = [p, this.__zoom.invert(p)];
    interrupt(this);
    g.start();

    function mousemoved(event) {
      noevent(event);
      if (!g.moved) {
        var dx = event.clientX - x0, dy = event.clientY - y0;
        g.moved = dx * dx + dy * dy > clickDistance2;
      }
      g.event(event)
       .zoom("mouse", constrain(translate(g.that.__zoom, g.mouse[0] = pointer(event, currentTarget), g.mouse[1]), g.extent, translateExtent));
    }

    function mouseupped(event) {
      v.on("mousemove.zoom mouseup.zoom", null);
      yesdrag(event.view, g.moved);
      noevent(event);
      g.event(event).end();
    }
  }

  function dblclicked(event, ...args) {
    if (!filter.apply(this, arguments)) return;
    var t0 = this.__zoom,
        p0 = pointer(event.changedTouches ? event.changedTouches[0] : event, this),
        p1 = t0.invert(p0),
        k1 = t0.k * (event.shiftKey ? 0.5 : 2),
        t1 = constrain(translate(scale(t0, k1), p0, p1), extent.apply(this, args), translateExtent);

    noevent(event);
    if (duration > 0) select(this).transition().duration(duration).call(schedule, t1, p0, event);
    else select(this).call(zoom.transform, t1, p0, event);
  }

  function touchstarted(event, ...args) {
    if (!filter.apply(this, arguments)) return;
    var touches = event.touches,
        n = touches.length,
        g = gesture(this, args, event.changedTouches.length === n).event(event),
        started, i, t, p;

    nopropagation(event);
    for (i = 0; i < n; ++i) {
      t = touches[i], p = pointer(t, this);
      p = [p, this.__zoom.invert(p), t.identifier];
      if (!g.touch0) g.touch0 = p, started = true, g.taps = 1 + !!touchstarting;
      else if (!g.touch1 && g.touch0[2] !== p[2]) g.touch1 = p, g.taps = 0;
    }

    if (touchstarting) touchstarting = clearTimeout(touchstarting);

    if (started) {
      if (g.taps < 2) touchfirst = p[0], touchstarting = setTimeout(function() { touchstarting = null; }, touchDelay);
      interrupt(this);
      g.start();
    }
  }

  function touchmoved(event, ...args) {
    if (!this.__zooming) return;
    var g = gesture(this, args).event(event),
        touches = event.changedTouches,
        n = touches.length, i, t, p, l;

    noevent(event);
    for (i = 0; i < n; ++i) {
      t = touches[i], p = pointer(t, this);
      if (g.touch0 && g.touch0[2] === t.identifier) g.touch0[0] = p;
      else if (g.touch1 && g.touch1[2] === t.identifier) g.touch1[0] = p;
    }
    t = g.that.__zoom;
    if (g.touch1) {
      var p0 = g.touch0[0], l0 = g.touch0[1],
          p1 = g.touch1[0], l1 = g.touch1[1],
          dp = (dp = p1[0] - p0[0]) * dp + (dp = p1[1] - p0[1]) * dp,
          dl = (dl = l1[0] - l0[0]) * dl + (dl = l1[1] - l0[1]) * dl;
      t = scale(t, Math.sqrt(dp / dl));
      p = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2];
      l = [(l0[0] + l1[0]) / 2, (l0[1] + l1[1]) / 2];
    }
    else if (g.touch0) p = g.touch0[0], l = g.touch0[1];
    else return;

    g.zoom("touch", constrain(translate(t, p, l), g.extent, translateExtent));
  }

  function touchended(event, ...args) {
    if (!this.__zooming) return;
    var g = gesture(this, args).event(event),
        touches = event.changedTouches,
        n = touches.length, i, t;

    nopropagation(event);
    if (touchending) clearTimeout(touchending);
    touchending = setTimeout(function() { touchending = null; }, touchDelay);
    for (i = 0; i < n; ++i) {
      t = touches[i];
      if (g.touch0 && g.touch0[2] === t.identifier) delete g.touch0;
      else if (g.touch1 && g.touch1[2] === t.identifier) delete g.touch1;
    }
    if (g.touch1 && !g.touch0) g.touch0 = g.touch1, delete g.touch1;
    if (g.touch0) g.touch0[1] = this.__zoom.invert(g.touch0[0]);
    else {
      g.end();
      // If this was a dbltap, reroute to the (optional) dblclick.zoom handler.
      if (g.taps === 2) {
        t = pointer(t, this);
        if (Math.hypot(touchfirst[0] - t[0], touchfirst[1] - t[1]) < tapDistance) {
          var p = select(this).on("dblclick.zoom");
          if (p) p.apply(this, arguments);
        }
      }
    }
  }

  zoom.wheelDelta = function(_) {
    return arguments.length ? (wheelDelta = typeof _ === "function" ? _ : constant(+_), zoom) : wheelDelta;
  };

  zoom.filter = function(_) {
    return arguments.length ? (filter = typeof _ === "function" ? _ : constant(!!_), zoom) : filter;
  };

  zoom.touchable = function(_) {
    return arguments.length ? (touchable = typeof _ === "function" ? _ : constant(!!_), zoom) : touchable;
  };

  zoom.extent = function(_) {
    return arguments.length ? (extent = typeof _ === "function" ? _ : constant([[+_[0][0], +_[0][1]], [+_[1][0], +_[1][1]]]), zoom) : extent;
  };

  zoom.scaleExtent = function(_) {
    return arguments.length ? (scaleExtent[0] = +_[0], scaleExtent[1] = +_[1], zoom) : [scaleExtent[0], scaleExtent[1]];
  };

  zoom.translateExtent = function(_) {
    return arguments.length ? (translateExtent[0][0] = +_[0][0], translateExtent[1][0] = +_[1][0], translateExtent[0][1] = +_[0][1], translateExtent[1][1] = +_[1][1], zoom) : [[translateExtent[0][0], translateExtent[0][1]], [translateExtent[1][0], translateExtent[1][1]]];
  };

  zoom.constrain = function(_) {
    return arguments.length ? (constrain = _, zoom) : constrain;
  };

  zoom.duration = function(_) {
    return arguments.length ? (duration = +_, zoom) : duration;
  };

  zoom.interpolate = function(_) {
    return arguments.length ? (interpolate = _, zoom) : interpolate;
  };

  zoom.on = function() {
    var value = listeners.on.apply(listeners, arguments);
    return value === listeners ? zoom : value;
  };

  zoom.clickDistance = function(_) {
    return arguments.length ? (clickDistance2 = (_ = +_) * _, zoom) : Math.sqrt(clickDistance2);
  };

  zoom.tapDistance = function(_) {
    return arguments.length ? (tapDistance = +_, zoom) : tapDistance;
  };

  return zoom;
}

const errorMessages = {
    error001: (lib = 'react') => `Seems like you have not used ${lib === 'svelte' ? 'SvelteFlowProvider' : 'ReactFlowProvider'} as an ancestor. Help: https://${lib}flow.dev/error#001`,
    error002: () => "It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",
    error003: (nodeType) => `Node type "${nodeType}" not found. Using fallback type "default".`,
    error004: () => 'The parent container needs a width and a height to render the graph.',
    error005: () => 'Only child nodes can use a parent extent.',
    error006: () => "Can't create edge. An edge needs a source and a target.",
    error007: (id) => `The old edge with id=${id} does not exist.`,
    error009: (type) => `Marker type "${type}" doesn't exist.`,
    error008: (handleType, { id, sourceHandle, targetHandle }) => `Couldn't create edge for ${handleType} handle id: "${handleType === 'source' ? sourceHandle : targetHandle}", edge id: ${id}.`,
    error010: () => 'Handle: No node id found. Make sure to only use a Handle inside a custom Node.',
    error011: (edgeType) => `Edge type "${edgeType}" not found. Using fallback type "default".`,
    error012: (id) => `Node with id "${id}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,
    error013: (lib = 'react') => `It seems that you haven't loaded the styles. Please import '@xyflow/${lib}/dist/style.css' or base.css to make sure everything is working properly.`,
    error014: () => 'useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.',
    error015: () => 'It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.',
    error016: (id) => `Edge with id "${id}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`,
};
const infiniteExtent = [
    [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
    [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY],
];
const elementSelectionKeys = ['Enter', ' ', 'Escape'];
const defaultAriaLabelConfig = {
    'node.a11yDescription.default': 'Press enter or space to select a node. Press delete to remove it and escape to cancel.',
    'node.a11yDescription.keyboardDisabled': 'Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.',
    'node.a11yDescription.ariaLiveMessage': ({ direction, x, y }) => `Moved selected node ${direction}. New position, x: ${x}, y: ${y}`,
    'edge.a11yDescription.default': 'Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.',
    // Control elements
    'controls.ariaLabel': 'Control Panel',
    'controls.zoomIn.ariaLabel': 'Zoom In',
    'controls.zoomOut.ariaLabel': 'Zoom Out',
    'controls.fitView.ariaLabel': 'Fit View',
    'controls.interactive.ariaLabel': 'Toggle Interactivity',
    // Mini map
    'minimap.ariaLabel': 'Mini Map',
    // Handle
    'handle.ariaLabel': 'Handle',
};

/**
 * The `ConnectionMode` is used to set the mode of connection between nodes.
 * The `Strict` mode is the default one and only allows source to target edges.
 * `Loose` mode allows source to source and target to target edges as well.
 *
 * @public
 */
var ConnectionMode;
(function (ConnectionMode) {
    ConnectionMode["Strict"] = "strict";
    ConnectionMode["Loose"] = "loose";
})(ConnectionMode || (ConnectionMode = {}));
/**
 * This enum is used to set the different modes of panning the viewport when the
 * user scrolls. The `Free` mode allows the user to pan in any direction by scrolling
 * with a device like a trackpad. The `Vertical` and `Horizontal` modes restrict
 * scroll panning to only the vertical or horizontal axis, respectively.
 *
 * @public
 */
var PanOnScrollMode;
(function (PanOnScrollMode) {
    PanOnScrollMode["Free"] = "free";
    PanOnScrollMode["Vertical"] = "vertical";
    PanOnScrollMode["Horizontal"] = "horizontal";
})(PanOnScrollMode || (PanOnScrollMode = {}));
var SelectionMode;
(function (SelectionMode) {
    SelectionMode["Partial"] = "partial";
    SelectionMode["Full"] = "full";
})(SelectionMode || (SelectionMode = {}));
const initialConnection = {
    inProgress: false,
    isValid: null,
    from: null,
    fromHandle: null,
    fromPosition: null,
    fromNode: null,
    to: null,
    toHandle: null,
    toPosition: null,
    toNode: null,
    pointer: null,
};

/**
 * If you set the `connectionLineType` prop on your [`<ReactFlow />`](/api-reference/react-flow#connection-connectionLineType)
 *component, it will dictate the style of connection line rendered when creating
 *new edges.
 *
 * @public
 *
 * @remarks If you choose to render a custom connection line component, this value will be
 *passed to your component as part of its [`ConnectionLineComponentProps`](/api-reference/types/connection-line-component-props).
 */
var ConnectionLineType;
(function (ConnectionLineType) {
    ConnectionLineType["Bezier"] = "default";
    ConnectionLineType["Straight"] = "straight";
    ConnectionLineType["Step"] = "step";
    ConnectionLineType["SmoothStep"] = "smoothstep";
    ConnectionLineType["SimpleBezier"] = "simplebezier";
})(ConnectionLineType || (ConnectionLineType = {}));
/**
 * Edges may optionally have a marker on either end. The MarkerType type enumerates
 * the options available to you when configuring a given marker.
 *
 * @public
 */
var MarkerType;
(function (MarkerType) {
    MarkerType["Arrow"] = "arrow";
    MarkerType["ArrowClosed"] = "arrowclosed";
})(MarkerType || (MarkerType = {}));

/**
 * While [`PanelPosition`](/api-reference/types/panel-position) can be used to place a
 * component in the corners of a container, the `Position` enum is less precise and used
 * primarily in relation to edges and handles.
 *
 * @public
 */
var Position;
(function (Position) {
    Position["Left"] = "left";
    Position["Top"] = "top";
    Position["Right"] = "right";
    Position["Bottom"] = "bottom";
})(Position || (Position = {}));
const oppositePosition = {
    [Position.Left]: Position.Right,
    [Position.Right]: Position.Left,
    [Position.Top]: Position.Bottom,
    [Position.Bottom]: Position.Top,
};

/**
 * Test whether an object is usable as an Edge
 * @public
 * @remarks In TypeScript this is a type guard that will narrow the type of whatever you pass in to Edge if it returns true
 * @param element - The element to test
 * @returns A boolean indicating whether the element is an Edge
 */
const isEdgeBase = (element) => !!element && typeof element === 'object' && 'id' in element && 'source' in element && 'target' in element;
/**
 * Test whether an object is usable as a Node
 * @public
 * @remarks In TypeScript this is a type guard that will narrow the type of whatever you pass in to Node if it returns true
 * @param element - The element to test
 * @returns A boolean indicating whether the element is an Node
 */
const isNodeBase = (element) => !!element && typeof element === 'object' && 'id' in element && 'position' in element && !('source' in element) && !('target' in element);
const isInternalNodeBase = (element) => !!element && typeof element === 'object' && 'id' in element && 'internals' in element && !('source' in element) && !('target' in element);
const getNodePositionWithOrigin = (node, nodeOrigin = [0, 0]) => {
    const { width, height } = getNodeDimensions(node);
    const origin = node.origin ?? nodeOrigin;
    const offsetX = width * origin[0];
    const offsetY = height * origin[1];
    return {
        x: node.position.x - offsetX,
        y: node.position.y - offsetY,
    };
};
/**
 * Returns the bounding box that contains all the given nodes in an array. This can
 * be useful when combined with [`getViewportForBounds`](/api-reference/utils/get-viewport-for-bounds)
 * to calculate the correct transform to fit the given nodes in a viewport.
 * @public
 * @remarks Useful when combined with {@link getViewportForBounds} to calculate the correct transform to fit the given nodes in a viewport.
 * @param nodes - Nodes to calculate the bounds for.
 * @returns Bounding box enclosing all nodes.
 *
 * @remarks This function was previously called `getRectOfNodes`
 *
 * @example
 * ```js
 *import { getNodesBounds } from '@xyflow/react';
 *
 *const nodes = [
 *  {
 *    id: 'a',
 *    position: { x: 0, y: 0 },
 *    data: { label: 'a' },
 *    width: 50,
 *    height: 25,
 *  },
 *  {
 *    id: 'b',
 *    position: { x: 100, y: 100 },
 *    data: { label: 'b' },
 *    width: 50,
 *    height: 25,
 *  },
 *];
 *
 *const bounds = getNodesBounds(nodes);
 *```
 */
const getNodesBounds = (nodes, params = { nodeOrigin: [0, 0] }) => {
    if (nodes.length === 0) {
        return { x: 0, y: 0, width: 0, height: 0 };
    }
    let hasNode = false;
    const box = nodes.reduce((currBox, nodeOrId) => {
        const isId = typeof nodeOrId === 'string';
        let currentNode = !params.nodeLookup && !isId ? nodeOrId : undefined;
        if (params.nodeLookup) {
            currentNode = isId
                ? params.nodeLookup.get(nodeOrId)
                : !isInternalNodeBase(nodeOrId)
                    ? params.nodeLookup.get(nodeOrId.id)
                    : nodeOrId;
        }
        /*
         * Skip ids/nodes that can't be resolved (e.g. a stale or already-removed id).
         * Merging a phantom box at the origin would stretch the bounds to include
         * (0, 0). This mirrors getInternalNodesBounds, which skips unmatched nodes.
         */
        if (!currentNode) {
            return currBox;
        }
        hasNode = true;
        return getBoundsOfBoxes(currBox, nodeToBox(currentNode, params.nodeOrigin));
    }, { x: Infinity, y: Infinity, x2: -Infinity, y2: -Infinity });
    return hasNode ? boxToRect(box) : { x: 0, y: 0, width: 0, height: 0 };
};
/**
 * Determines a bounding box that contains all given nodes in an array
 * @internal
 */
const getInternalNodesBounds = (nodeLookup, params = {}) => {
    let box = { x: Infinity, y: Infinity, x2: -Infinity, y2: -Infinity };
    let hasVisibleNodes = false;
    nodeLookup.forEach((node) => {
        if (params.filter === undefined || params.filter(node)) {
            box = getBoundsOfBoxes(box, nodeToBox(node));
            hasVisibleNodes = true;
        }
    });
    return hasVisibleNodes ? boxToRect(box) : { x: 0, y: 0, width: 0, height: 0 };
};
const getNodesInside = (nodes, rect, [tx, ty, tScale] = [0, 0, 1], partially = false, 
// set excludeNonSelectableNodes if you want to pay attention to the nodes "selectable" attribute
excludeNonSelectableNodes = false) => {
    // viewport in flow coordinates, as scalars to avoid a Rect allocation per node
    const paneX = (rect.x - tx) / tScale;
    const paneY = (rect.y - ty) / tScale;
    const paneWidth = rect.width / tScale;
    const paneHeight = rect.height / tScale;
    const visibleNodes = [];
    for (const node of nodes.values()) {
        const { measured, selectable = true, hidden = false } = node;
        if ((excludeNonSelectableNodes && !selectable) || hidden) {
            continue;
        }
        const width = measured.width ?? node.width ?? node.initialWidth ?? 0;
        const height = measured.height ?? node.height ?? node.initialHeight ?? 0;
        const { x, y } = node.internals.positionAbsolute;
        const overlappingArea = getRectsOverlappingArea(paneX, paneY, paneWidth, paneHeight, x, y, width, height);
        const area = width * height;
        const partiallyVisible = partially && overlappingArea > 0;
        const forceInitialRender = !node.internals.handleBounds;
        const isVisible = forceInitialRender || partiallyVisible || overlappingArea >= area;
        if (isVisible || node.dragging) {
            visibleNodes.push(node);
        }
    }
    return visibleNodes;
};
/**
 * This utility filters an array of edges, keeping only those where either the source or target
 * node is present in the given array of nodes.
 * @public
 * @param nodes - Nodes you want to get the connected edges for.
 * @param edges - All edges.
 * @returns Array of edges that connect any of the given nodes with each other.
 *
 * @example
 * ```js
 *import { getConnectedEdges } from '@xyflow/react';
 *
 *const nodes = [
 *  { id: 'a', position: { x: 0, y: 0 } },
 *  { id: 'b', position: { x: 100, y: 0 } },
 *];
 *
 *const edges = [
 *  { id: 'a->c', source: 'a', target: 'c' },
 *  { id: 'c->d', source: 'c', target: 'd' },
 *];
 *
 *const connectedEdges = getConnectedEdges(nodes, edges);
 * // => [{ id: 'a->c', source: 'a', target: 'c' }]
 *```
 */
const getConnectedEdges = (nodes, edges) => {
    const nodeIds = new Set();
    nodes.forEach((node) => {
        nodeIds.add(node.id);
    });
    return edges.filter((edge) => nodeIds.has(edge.source) || nodeIds.has(edge.target));
};
function getFitViewNodes(nodeLookup, options) {
    const fitViewNodes = new Map();
    const optionNodeIds = options?.nodes ? new Set(options.nodes.map((node) => node.id)) : null;
    nodeLookup.forEach((n) => {
        let isVisible;
        if (options?.includeHiddenNodes) {
            /*
             * when hidden nodes are included they were never rendered, so they have no
             * measured size. Fall back to the declared dimensions (same fallback as
             * nodeToBox) so a hidden node with an intrinsic size still contributes to
             * the fit bounds instead of being dropped by a measured-only check. (#5841)
             */
            const { width, height } = getNodeDimensions(n);
            isVisible = width > 0 && height > 0;
        }
        else {
            isVisible = Boolean(n.measured.width && n.measured.height && !n.hidden);
        }
        if (isVisible && (!optionNodeIds || optionNodeIds.has(n.id))) {
            fitViewNodes.set(n.id, n);
        }
    });
    return fitViewNodes;
}
async function fitViewport({ nodes, width, height, panZoom, minZoom, maxZoom }, options) {
    if (nodes.size === 0) {
        return true;
    }
    const nodesToFit = getFitViewNodes(nodes, options);
    const bounds = getInternalNodesBounds(nodesToFit);
    const viewport = getViewportForBounds(bounds, width, height, options?.minZoom ?? minZoom, options?.maxZoom ?? maxZoom, options?.padding ?? 0.1);
    await panZoom.setViewport(viewport, {
        duration: options?.duration,
        ease: options?.ease,
        interpolate: options?.interpolate,
    });
    return true;
}
/**
 * This function calculates the next position of a node, taking into account the node's extent, parent node, and origin.
 *
 * @internal
 * @returns position, positionAbsolute
 */
function calculateNodePosition({ nodeId, nextPosition, nodeLookup, nodeOrigin = [0, 0], nodeExtent, onError, }) {
    const node = nodeLookup.get(nodeId);
    const parentNode = node.parentId ? nodeLookup.get(node.parentId) : undefined;
    const { x: parentX, y: parentY } = parentNode ? parentNode.internals.positionAbsolute : { x: 0, y: 0 };
    const origin = node.origin ?? nodeOrigin;
    let extent = node.extent || nodeExtent;
    if (node.extent === 'parent' && !node.expandParent) {
        if (!parentNode) {
            onError?.('005', errorMessages['error005']());
        }
        else {
            const { width: parentWidth, height: parentHeight } = getNodeDimensions(parentNode);
            if (parentWidth && parentHeight) {
                extent = [
                    [parentX, parentY],
                    [parentX + parentWidth, parentY + parentHeight],
                ];
            }
        }
    }
    else if (parentNode && isCoordinateExtent(node.extent)) {
        extent = [
            [node.extent[0][0] + parentX, node.extent[0][1] + parentY],
            [node.extent[1][0] + parentX, node.extent[1][1] + parentY],
        ];
    }
    const positionAbsolute = isCoordinateExtent(extent)
        ? clampPosition(nextPosition, extent, node.measured)
        : nextPosition;
    if (node.measured.width === undefined || node.measured.height === undefined) {
        onError?.('015', errorMessages['error015']());
    }
    return {
        position: {
            x: positionAbsolute.x - parentX + (node.measured.width ?? 0) * origin[0],
            y: positionAbsolute.y - parentY + (node.measured.height ?? 0) * origin[1],
        },
        positionAbsolute,
    };
}
/**
 * Pass in nodes & edges to delete, get arrays of nodes and edges that actually can be deleted
 * @internal
 * @param param.nodesToRemove - The nodes to remove
 * @param param.edgesToRemove - The edges to remove
 * @param param.nodes - All nodes
 * @param param.edges - All edges
 * @param param.onBeforeDelete - Callback to check which nodes and edges can be deleted
 * @returns nodes: nodes that can be deleted, edges: edges that can be deleted
 */
async function getElementsToRemove({ nodesToRemove = [], edgesToRemove = [], nodes, edges, onBeforeDelete, }) {
    const nodeIds = new Set(nodesToRemove.map((node) => node.id));
    const matchingNodes = [];
    for (const node of nodes) {
        if (node.deletable === false) {
            continue;
        }
        const isIncluded = nodeIds.has(node.id);
        const parentHit = !isIncluded && node.parentId && matchingNodes.find((n) => n.id === node.parentId);
        if (isIncluded || parentHit) {
            matchingNodes.push(node);
        }
    }
    const edgeIds = new Set(edgesToRemove.map((edge) => edge.id));
    const deletableEdges = edges.filter((edge) => edge.deletable !== false);
    const connectedEdges = getConnectedEdges(matchingNodes, deletableEdges);
    const matchingEdges = connectedEdges;
    for (const edge of deletableEdges) {
        const isIncluded = edgeIds.has(edge.id);
        if (isIncluded && !matchingEdges.find((e) => e.id === edge.id)) {
            matchingEdges.push(edge);
        }
    }
    if (!onBeforeDelete) {
        return {
            edges: matchingEdges,
            nodes: matchingNodes,
        };
    }
    const onBeforeDeleteResult = await onBeforeDelete({
        nodes: matchingNodes,
        edges: matchingEdges,
    });
    if (typeof onBeforeDeleteResult === 'boolean') {
        return onBeforeDeleteResult ? { edges: matchingEdges, nodes: matchingNodes } : { edges: [], nodes: [] };
    }
    return onBeforeDeleteResult;
}

const clamp = (val, min = 0, max = 1) => Math.min(Math.max(val, min), max);
const clampPosition = (position = { x: 0, y: 0 }, extent, dimensions) => ({
    x: clamp(position.x, extent[0][0], extent[1][0] - (dimensions?.width ?? 0)),
    y: clamp(position.y, extent[0][1], extent[1][1] - (dimensions?.height ?? 0)),
});
function clampPositionToParent(childPosition, childDimensions, parent) {
    const { width: parentWidth, height: parentHeight } = getNodeDimensions(parent);
    const { x: parentX, y: parentY } = parent.internals.positionAbsolute;
    return clampPosition(childPosition, [
        [parentX, parentY],
        [parentX + parentWidth, parentY + parentHeight],
    ], childDimensions);
}
/**
 * Calculates the velocity of panning when the mouse is close to the edge of the canvas
 * @internal
 * @param value - One dimensional poition of the mouse (x or y)
 * @param min - Minimal position on canvas before panning starts
 * @param max - Maximal position on canvas before panning starts
 * @returns - A number between 0 and 1 that represents the velocity of panning
 */
const calcAutoPanVelocity = (value, min, max) => {
    if (value < min) {
        return clamp(Math.abs(value - min), 1, min) / min;
    }
    else if (value > max) {
        return -clamp(Math.abs(value - max), 1, min) / min;
    }
    return 0;
};
const calcAutoPan = (pos, bounds, speed = 15, distance = 40) => {
    const xMovement = calcAutoPanVelocity(pos.x, distance, bounds.width - distance) * speed;
    const yMovement = calcAutoPanVelocity(pos.y, distance, bounds.height - distance) * speed;
    return [xMovement, yMovement];
};
const getBoundsOfBoxes = (box1, box2) => ({
    x: Math.min(box1.x, box2.x),
    y: Math.min(box1.y, box2.y),
    x2: Math.max(box1.x2, box2.x2),
    y2: Math.max(box1.y2, box2.y2),
});
const rectToBox = ({ x, y, width, height }) => ({
    x,
    y,
    x2: x + width,
    y2: y + height,
});
const boxToRect = ({ x, y, x2, y2 }) => ({
    x,
    y,
    width: x2 - x,
    height: y2 - y,
});
const nodeToRect = (node, nodeOrigin = [0, 0]) => {
    const { x, y } = isInternalNodeBase(node)
        ? node.internals.positionAbsolute
        : getNodePositionWithOrigin(node, nodeOrigin);
    return {
        x,
        y,
        width: node.measured?.width ?? node.width ?? node.initialWidth ?? 0,
        height: node.measured?.height ?? node.height ?? node.initialHeight ?? 0,
    };
};
const nodeToBox = (node, nodeOrigin = [0, 0]) => {
    const { x, y } = isInternalNodeBase(node)
        ? node.internals.positionAbsolute
        : getNodePositionWithOrigin(node, nodeOrigin);
    return {
        x,
        y,
        x2: x + (node.measured?.width ?? node.width ?? node.initialWidth ?? 0),
        y2: y + (node.measured?.height ?? node.height ?? node.initialHeight ?? 0),
    };
};
const getBoundsOfRects = (rect1, rect2) => boxToRect(getBoundsOfBoxes(rectToBox(rect1), rectToBox(rect2)));
const getRectsOverlappingArea = (aX, aY, aWidth, aHeight, bX, bY, bWidth, bHeight) => {
    const xOverlap = Math.max(0, Math.min(aX + aWidth, bX + bWidth) - Math.max(aX, bX));
    const yOverlap = Math.max(0, Math.min(aY + aHeight, bY + bHeight) - Math.max(aY, bY));
    return Math.ceil(xOverlap * yOverlap);
};
const getOverlappingArea = (rectA, rectB) => getRectsOverlappingArea(rectA.x, rectA.y, rectA.width, rectA.height, rectB.x, rectB.y, rectB.width, rectB.height);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const isRectObject = (obj) => isNumeric(obj.width) && isNumeric(obj.height) && isNumeric(obj.x) && isNumeric(obj.y);
/* eslint-disable-next-line @typescript-eslint/no-explicit-any */
const isNumeric = (n) => !isNaN(n) && isFinite(n);
const createDevWarn = (lib, helpUrl) => (id, message) => {
};
const snapPosition = (position, snapGrid = [1, 1]) => {
    return {
        x: snapGrid[0] * Math.round(position.x / snapGrid[0]),
        y: snapGrid[1] * Math.round(position.y / snapGrid[1]),
    };
};
const pointToRendererPoint = ({ x, y }, [tx, ty, tScale], snapToGrid = false, snapGrid = [1, 1]) => {
    const position = {
        x: (x - tx) / tScale,
        y: (y - ty) / tScale,
    };
    return snapToGrid ? snapPosition(position, snapGrid) : position;
};
const rendererPointToPoint = ({ x, y }, [tx, ty, tScale]) => {
    return {
        x: x * tScale + tx,
        y: y * tScale + ty,
    };
};
/**
 * Parses a single padding value to a number
 * @internal
 * @param padding - Padding to parse
 * @param viewport - Width or height of the viewport
 * @returns The padding in pixels
 */
function parsePadding(padding, viewport) {
    if (typeof padding === 'number') {
        return Math.floor((viewport - viewport / (1 + padding)) * 0.5);
    }
    if (typeof padding === 'string' && padding.endsWith('px')) {
        const paddingValue = parseFloat(padding);
        if (!Number.isNaN(paddingValue)) {
            return Math.floor(paddingValue);
        }
    }
    if (typeof padding === 'string' && padding.endsWith('%')) {
        const paddingValue = parseFloat(padding);
        if (!Number.isNaN(paddingValue)) {
            return Math.floor(viewport * paddingValue * 0.01);
        }
    }
    console.error(`The padding value "${padding}" is invalid. Please provide a number or a string with a valid unit (px or %).`);
    return 0;
}
/**
 * Parses the paddings to an object with top, right, bottom, left, x and y paddings
 * @internal
 * @param padding - Padding to parse
 * @param width - Width of the viewport
 * @param height - Height of the viewport
 * @returns An object with the paddings in pixels
 */
function parsePaddings(padding, width, height) {
    if (typeof padding === 'string' || typeof padding === 'number') {
        const paddingY = parsePadding(padding, height);
        const paddingX = parsePadding(padding, width);
        return {
            top: paddingY,
            right: paddingX,
            bottom: paddingY,
            left: paddingX,
            x: paddingX * 2,
            y: paddingY * 2,
        };
    }
    if (typeof padding === 'object') {
        const top = parsePadding(padding.top ?? padding.y ?? 0, height);
        const bottom = parsePadding(padding.bottom ?? padding.y ?? 0, height);
        const left = parsePadding(padding.left ?? padding.x ?? 0, width);
        const right = parsePadding(padding.right ?? padding.x ?? 0, width);
        return { top, right, bottom, left, x: left + right, y: top + bottom };
    }
    return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
/**
 * Calculates the resulting paddings if the new viewport is applied
 * @internal
 * @param bounds - Bounds to fit inside viewport
 * @param x - X position of the viewport
 * @param y - Y position of the viewport
 * @param zoom - Zoom level of the viewport
 * @param width - Width of the viewport
 * @param height - Height of the viewport
 * @returns An object with the minimum padding required to fit the bounds inside the viewport
 */
function calculateAppliedPaddings(bounds, x, y, zoom, width, height) {
    const { x: left, y: top } = rendererPointToPoint(bounds, [x, y, zoom]);
    const { x: boundRight, y: boundBottom } = rendererPointToPoint({ x: bounds.x + bounds.width, y: bounds.y + bounds.height }, [x, y, zoom]);
    const right = width - boundRight;
    const bottom = height - boundBottom;
    return {
        left: Math.floor(left),
        top: Math.floor(top),
        right: Math.floor(right),
        bottom: Math.floor(bottom),
    };
}
/**
 * Returns a viewport that encloses the given bounds with padding.
 * @public
 * @remarks You can determine bounds of nodes with {@link getNodesBounds} and {@link getBoundsOfRects}
 * @param bounds - Bounds to fit inside viewport.
 * @param width - Width of the viewport.
 * @param height  - Height of the viewport.
 * @param minZoom - Minimum zoom level of the resulting viewport.
 * @param maxZoom - Maximum zoom level of the resulting viewport.
 * @param padding - Padding around the bounds.
 * @returns A transformed {@link Viewport} that encloses the given bounds which you can pass to e.g. {@link setViewport}.
 * @example
 * const { x, y, zoom } = getViewportForBounds(
 * { x: 0, y: 0, width: 100, height: 100},
 * 1200, 800, 0.5, 2);
 */
const getViewportForBounds = (bounds, width, height, minZoom, maxZoom, padding) => {
    // First we resolve all the paddings to actual pixel values
    const p = parsePaddings(padding, width, height);
    const xZoom = (width - p.x) / bounds.width;
    const yZoom = (height - p.y) / bounds.height;
    // We calculate the new x, y, zoom for a centered view
    const zoom = Math.min(xZoom, yZoom);
    const clampedZoom = clamp(zoom, minZoom, maxZoom);
    const boundsCenterX = bounds.x + bounds.width / 2;
    const boundsCenterY = bounds.y + bounds.height / 2;
    const x = width / 2 - boundsCenterX * clampedZoom;
    const y = height / 2 - boundsCenterY * clampedZoom;
    // Then we calculate the minimum padding, to respect asymmetric paddings
    const newPadding = calculateAppliedPaddings(bounds, x, y, clampedZoom, width, height);
    // We only want to have an offset if the newPadding is smaller than the required padding
    const offset = {
        left: Math.min(newPadding.left - p.left, 0),
        top: Math.min(newPadding.top - p.top, 0),
        right: Math.min(newPadding.right - p.right, 0),
        bottom: Math.min(newPadding.bottom - p.bottom, 0),
    };
    return {
        x: x - offset.left + offset.right,
        y: y - offset.top + offset.bottom,
        zoom: clampedZoom,
    };
};
const isMacOs = () => typeof navigator !== 'undefined' && navigator?.userAgent?.indexOf('Mac') >= 0;
function isCoordinateExtent(extent) {
    return extent !== undefined && extent !== null && extent !== 'parent';
}
function getNodeDimensions(node) {
    return {
        width: node.measured?.width ?? node.width ?? node.initialWidth ?? 0,
        height: node.measured?.height ?? node.height ?? node.initialHeight ?? 0,
    };
}
function nodeHasDimensions(node) {
    return ((node.measured?.width ?? node.width ?? node.initialWidth) !== undefined &&
        (node.measured?.height ?? node.height ?? node.initialHeight) !== undefined);
}
/**
 * Convert child position to absolute position
 *
 * @internal
 * @param position
 * @param parentId
 * @param nodeLookup
 * @param nodeOrigin
 * @returns an internal node with an absolute position
 */
function evaluateAbsolutePosition(position, dimensions = { width: 0, height: 0 }, parentId, nodeLookup, nodeOrigin) {
    const positionAbsolute = { ...position };
    const parent = nodeLookup.get(parentId);
    if (parent) {
        const origin = parent.origin || nodeOrigin;
        positionAbsolute.x += parent.internals.positionAbsolute.x - (dimensions.width ?? 0) * origin[0];
        positionAbsolute.y += parent.internals.positionAbsolute.y - (dimensions.height ?? 0) * origin[1];
    }
    return positionAbsolute;
}
function areSetsEqual(a, b) {
    if (a.size !== b.size) {
        return false;
    }
    for (const item of a) {
        if (!b.has(item)) {
            return false;
        }
    }
    return true;
}
/**
 * Polyfill for Promise.withResolvers until we can use it in all browsers
 * @internal
 */
function withResolvers() {
    let resolve;
    let reject;
    const promise = new Promise((res, rej) => {
        resolve = res;
        reject = rej;
    });
    return { promise, resolve, reject };
}
function mergeAriaLabelConfig(partial) {
    return { ...defaultAriaLabelConfig, ...(partial || {}) };
}
function getConnectionStatus(isValid) {
    return isValid === null ? null : isValid ? 'valid' : 'invalid';
}

function getPointerPosition(event, { snapGrid = [0, 0], snapToGrid = false, transform, containerBounds }) {
    const { x, y } = getEventPosition(event);
    const pointerPos = pointToRendererPoint({ x: x - (containerBounds?.left ?? 0), y: y - (containerBounds?.top ?? 0) }, transform);
    const { x: xSnapped, y: ySnapped } = snapToGrid ? snapPosition(pointerPos, snapGrid) : pointerPos;
    // we need the snapped position in order to be able to skip unnecessary drag events
    return {
        xSnapped,
        ySnapped,
        ...pointerPos,
    };
}
const getDimensions = (node) => ({
    width: node.offsetWidth,
    height: node.offsetHeight,
});
const getHostForElement = (element) => element?.getRootNode?.() || window?.document;
const inputTags = ['INPUT', 'SELECT', 'TEXTAREA'];
function isInputDOMNode(event) {
    // using composed path for handling shadow dom
    const target = (event.composedPath?.()?.[0] || event.target);
    if (target?.nodeType !== 1 /* Node.ELEMENT_NODE */)
        return false;
    const isInput = inputTags.includes(target.nodeName) || target.hasAttribute('contenteditable');
    // when an input field is focused we don't want to trigger deletion or movement of nodes
    return isInput || !!target.closest('.nokey');
}
const isMouseEvent = (event) => 'clientX' in event;
const getEventPosition = (event, bounds) => {
    const isMouse = isMouseEvent(event);
    const evtX = isMouse ? event.clientX : event.touches?.[0].clientX;
    const evtY = isMouse ? event.clientY : event.touches?.[0].clientY;
    return {
        x: evtX - (bounds?.left ?? 0),
        y: evtY - (bounds?.top ?? 0),
    };
};
/*
 * The handle bounds are calculated relative to the node element.
 * We store them in the internals object of the node in order to avoid
 * unnecessary recalculations.
 */
const getHandleBounds = (type, nodeElement, nodeBounds, zoom, nodeId) => {
    const handles = nodeElement.querySelectorAll(`.${type}`);
    if (!handles || !handles.length) {
        return null;
    }
    return Array.from(handles).map((handle) => {
        const handleBounds = handle.getBoundingClientRect();
        return {
            id: handle.getAttribute('data-handleid'),
            type,
            nodeId,
            position: handle.getAttribute('data-handlepos'),
            x: (handleBounds.left - nodeBounds.left) / zoom,
            y: (handleBounds.top - nodeBounds.top) / zoom,
            ...getDimensions(handle),
        };
    });
};

function getBezierEdgeCenter({ sourceX, sourceY, targetX, targetY, sourceControlX, sourceControlY, targetControlX, targetControlY, }) {
    /*
     * cubic bezier t=0.5 mid point, not the actual mid point, but easy to calculate
     * https://stackoverflow.com/questions/67516101/how-to-find-distance-mid-point-of-bezier-curve
     */
    const centerX = sourceX * 0.125 + sourceControlX * 0.375 + targetControlX * 0.375 + targetX * 0.125;
    const centerY = sourceY * 0.125 + sourceControlY * 0.375 + targetControlY * 0.375 + targetY * 0.125;
    const offsetX = Math.abs(centerX - sourceX);
    const offsetY = Math.abs(centerY - sourceY);
    return [centerX, centerY, offsetX, offsetY];
}
function calculateControlOffset(distance, curvature) {
    if (distance >= 0) {
        return 0.5 * distance;
    }
    return curvature * 25 * Math.sqrt(-distance);
}
function getControlWithCurvature({ pos, x1, y1, x2, y2, c }) {
    switch (pos) {
        case Position.Left:
            return [x1 - calculateControlOffset(x1 - x2, c), y1];
        case Position.Right:
            return [x1 + calculateControlOffset(x2 - x1, c), y1];
        case Position.Top:
            return [x1, y1 - calculateControlOffset(y1 - y2, c)];
        case Position.Bottom:
            return [x1, y1 + calculateControlOffset(y2 - y1, c)];
    }
}
/**
 * The `getBezierPath` util returns everything you need to render a bezier edge
 *between two nodes.
 * @public
 * @returns A path string you can use in an SVG, the `labelX` and `labelY` position (center of path)
 * and `offsetX`, `offsetY` between source handle and label.
 * - `path`: the path to use in an SVG `<path>` element.
 * - `labelX`: the `x` position you can use to render a label for this edge.
 * - `labelY`: the `y` position you can use to render a label for this edge.
 * - `offsetX`: the absolute difference between the source `x` position and the `x` position of the
 * middle of this path.
 * - `offsetY`: the absolute difference between the source `y` position and the `y` position of the
 * middle of this path.
 * @example
 * ```js
 *  const source = { x: 0, y: 20 };
 *  const target = { x: 150, y: 100 };
 *
 *  const [path, labelX, labelY, offsetX, offsetY] = getBezierPath({
 *    sourceX: source.x,
 *    sourceY: source.y,
 *    sourcePosition: Position.Right,
 *    targetX: target.x,
 *    targetY: target.y,
 *    targetPosition: Position.Left,
 *});
 *```
 *
 * @remarks This function returns a tuple (aka a fixed-size array) to make it easier to
 *work with multiple edge paths at once.
 */
function getBezierPath({ sourceX, sourceY, sourcePosition = Position.Bottom, targetX, targetY, targetPosition = Position.Top, curvature = 0.25, }) {
    const [sourceControlX, sourceControlY] = getControlWithCurvature({
        pos: sourcePosition,
        x1: sourceX,
        y1: sourceY,
        x2: targetX,
        y2: targetY,
        c: curvature,
    });
    const [targetControlX, targetControlY] = getControlWithCurvature({
        pos: targetPosition,
        x1: targetX,
        y1: targetY,
        x2: sourceX,
        y2: sourceY,
        c: curvature,
    });
    const [labelX, labelY, offsetX, offsetY] = getBezierEdgeCenter({
        sourceX,
        sourceY,
        targetX,
        targetY,
        sourceControlX,
        sourceControlY,
        targetControlX,
        targetControlY,
    });
    return [
        `M${sourceX},${sourceY} C${sourceControlX},${sourceControlY} ${targetControlX},${targetControlY} ${targetX},${targetY}`,
        labelX,
        labelY,
        offsetX,
        offsetY,
    ];
}

// this is used for straight edges and simple smoothstep edges (LTR, RTL, BTT, TTB)
function getEdgeCenter({ sourceX, sourceY, targetX, targetY, }) {
    const xOffset = Math.abs(targetX - sourceX) / 2;
    const centerX = targetX < sourceX ? targetX + xOffset : targetX - xOffset;
    const yOffset = Math.abs(targetY - sourceY) / 2;
    const centerY = targetY < sourceY ? targetY + yOffset : targetY - yOffset;
    return [centerX, centerY, xOffset, yOffset];
}
/**
 * Returns the z-index for an edge based on the node it connects and whether it is selected.
 * By default, edges are rendered below nodes. This behaviour is different for edges that are
 * connected to nodes with a parent, as they are rendered above the parent node.
 */
function getElevatedEdgeZIndex({ sourceNode, targetNode, selected = false, zIndex = 0, elevateOnSelect = false, zIndexMode = 'basic', }) {
    if (zIndexMode === 'manual') {
        return zIndex;
    }
    const edgeZ = elevateOnSelect && selected ? zIndex + 1000 : zIndex;
    const nodeZ = Math.max(sourceNode.parentId || (elevateOnSelect && sourceNode.selected) ? sourceNode.internals.z : 0, targetNode.parentId || (elevateOnSelect && targetNode.selected) ? targetNode.internals.z : 0);
    return edgeZ + nodeZ;
}
function isEdgeVisible({ sourceNode, targetNode, width, height, transform }) {
    const edgeBox = getBoundsOfBoxes(nodeToBox(sourceNode), nodeToBox(targetNode));
    if (edgeBox.x === edgeBox.x2) {
        edgeBox.x2 += 1;
    }
    if (edgeBox.y === edgeBox.y2) {
        edgeBox.y2 += 1;
    }
    const viewRect = {
        x: -transform[0] / transform[2],
        y: -transform[1] / transform[2],
        width: width / transform[2],
        height: height / transform[2],
    };
    return getOverlappingArea(viewRect, boxToRect(edgeBox)) > 0;
}
/**
 * The default edge ID generator function. Generates an ID based on the source, target, and handles.
 * @public
 * @param params - The connection or edge to generate an ID for.
 * @returns The generated edge ID.
 */
const getEdgeId = ({ source, sourceHandle, target, targetHandle }) => `xy-edge__${source}${sourceHandle || ''}-${target}${targetHandle || ''}`;
const connectionExists = (edge, edges) => {
    return edges.some((el) => el.source === edge.source &&
        el.target === edge.target &&
        (el.sourceHandle === edge.sourceHandle || (!el.sourceHandle && !edge.sourceHandle)) &&
        (el.targetHandle === edge.targetHandle || (!el.targetHandle && !edge.targetHandle)));
};
/**
 * This util is a convenience function to add a new Edge to an array of edges. It also performs some validation to make sure you don't add an invalid edge or duplicate an existing one.
 * @public
 * @param edgeParams - Either an `Edge` or a `Connection` you want to add.
 * @param edges - The array of all current edges.
 * @param options - Optional configuration object.
 * @returns A new array of edges with the new edge added.
 *
 * @remarks If an edge with the same `target` and `source` already exists (and the same
 *`targetHandle` and `sourceHandle` if those are set), then this util won't add
 *a new edge even if the `id` property is different.
 *
 */
const addEdge$1 = (edgeParams, edges, options = {}) => {
    if (!edgeParams.source || !edgeParams.target) {
        options.onError?.('006', errorMessages['error006']());
        return edges;
    }
    const edgeIdGenerator = options.getEdgeId || getEdgeId;
    let edge;
    if (isEdgeBase(edgeParams)) {
        edge = { ...edgeParams };
    }
    else {
        edge = {
            ...edgeParams,
            id: edgeIdGenerator(edgeParams),
        };
    }
    if (connectionExists(edge, edges)) {
        return edges;
    }
    if (edge.sourceHandle === null) {
        delete edge.sourceHandle;
    }
    if (edge.targetHandle === null) {
        delete edge.targetHandle;
    }
    return edges.concat(edge);
};

/**
 * Calculates the straight line path between two points.
 * @public
 * @returns A path string you can use in an SVG, the `labelX` and `labelY` position (center of path)
 * and `offsetX`, `offsetY` between source handle and label.
 *
 * - `path`: the path to use in an SVG `<path>` element.
 * - `labelX`: the `x` position you can use to render a label for this edge.
 * - `labelY`: the `y` position you can use to render a label for this edge.
 * - `offsetX`: the absolute difference between the source `x` position and the `x` position of the
 * middle of this path.
 * - `offsetY`: the absolute difference between the source `y` position and the `y` position of the
 * middle of this path.
 * @example
 * ```js
 *  const source = { x: 0, y: 20 };
 *  const target = { x: 150, y: 100 };
 *
 *  const [path, labelX, labelY, offsetX, offsetY] = getStraightPath({
 *    sourceX: source.x,
 *    sourceY: source.y,
 *    sourcePosition: Position.Right,
 *    targetX: target.x,
 *    targetY: target.y,
 *    targetPosition: Position.Left,
 *  });
 * ```
 * @remarks This function returns a tuple (aka a fixed-size array) to make it easier to work with multiple edge paths at once.
 */
function getStraightPath({ sourceX, sourceY, targetX, targetY, }) {
    const [labelX, labelY, offsetX, offsetY] = getEdgeCenter({
        sourceX,
        sourceY,
        targetX,
        targetY,
    });
    return [`M ${sourceX},${sourceY}L ${targetX},${targetY}`, labelX, labelY, offsetX, offsetY];
}

const handleDirections = {
    [Position.Left]: { x: -1, y: 0 },
    [Position.Right]: { x: 1, y: 0 },
    [Position.Top]: { x: 0, y: -1 },
    [Position.Bottom]: { x: 0, y: 1 },
};
const getDirection = ({ source, sourcePosition = Position.Bottom, target, }) => {
    if (sourcePosition === Position.Left || sourcePosition === Position.Right) {
        return source.x < target.x ? { x: 1, y: 0 } : { x: -1, y: 0 };
    }
    return source.y < target.y ? { x: 0, y: 1 } : { x: 0, y: -1 };
};
const distance = (a, b) => Math.sqrt(Math.pow(b.x - a.x, 2) + Math.pow(b.y - a.y, 2));
// checks if b lies on the straight segment from a to c, including b === c
const isBetween = (a, b, c) => (a.x === b.x && b.x === c.x && (b.y - a.y) * (c.y - b.y) >= 0) ||
    (a.y === b.y && b.y === c.y && (b.x - a.x) * (c.x - b.x) >= 0);
/*
 * With this function we try to mimic an orthogonal edge routing behaviour
 * It's not as good as a real orthogonal edge routing, but it's faster and good enough as a default for step and smooth step edges
 */
function getPoints({ source, sourcePosition = Position.Bottom, target, targetPosition = Position.Top, center, offset, stepPosition, }) {
    const sourceDir = handleDirections[sourcePosition];
    const targetDir = handleDirections[targetPosition];
    const sourceGapped = { x: source.x + sourceDir.x * offset, y: source.y + sourceDir.y * offset };
    const targetGapped = { x: target.x + targetDir.x * offset, y: target.y + targetDir.y * offset };
    const dir = getDirection({
        source: sourceGapped,
        sourcePosition,
        target: targetGapped,
    });
    const dirAccessor = dir.x !== 0 ? 'x' : 'y';
    const currDir = dir[dirAccessor];
    let points = [];
    let centerX, centerY;
    const sourceGapOffset = { x: 0, y: 0 };
    const targetGapOffset = { x: 0, y: 0 };
    const [, , defaultOffsetX, defaultOffsetY] = getEdgeCenter({
        sourceX: source.x,
        sourceY: source.y,
        targetX: target.x,
        targetY: target.y,
    });
    // opposite handle positions, default case
    if (sourceDir[dirAccessor] * targetDir[dirAccessor] === -1) {
        if (dirAccessor === 'x') {
            // Primary direction is horizontal, so stepPosition affects X coordinate
            centerX = center.x ?? sourceGapped.x + (targetGapped.x - sourceGapped.x) * stepPosition;
            centerY = center.y ?? (sourceGapped.y + targetGapped.y) / 2;
        }
        else {
            // Primary direction is vertical, so stepPosition affects Y coordinate
            centerX = center.x ?? (sourceGapped.x + targetGapped.x) / 2;
            centerY = center.y ?? sourceGapped.y + (targetGapped.y - sourceGapped.y) * stepPosition;
        }
        /*
         *    --->
         *    |
         * >---
         */
        const verticalSplit = [
            { x: centerX, y: sourceGapped.y },
            { x: centerX, y: targetGapped.y },
        ];
        /*
         *    |
         *  ---
         *  |
         */
        const horizontalSplit = [
            { x: sourceGapped.x, y: centerY },
            { x: targetGapped.x, y: centerY },
        ];
        if (sourceDir[dirAccessor] === currDir) {
            points = dirAccessor === 'x' ? verticalSplit : horizontalSplit;
        }
        else {
            points = dirAccessor === 'x' ? horizontalSplit : verticalSplit;
        }
    }
    else {
        // sourceTarget means we take x from source and y from target, targetSource is the opposite
        const sourceTarget = [{ x: sourceGapped.x, y: targetGapped.y }];
        const targetSource = [{ x: targetGapped.x, y: sourceGapped.y }];
        // this handles edges with same handle positions
        if (dirAccessor === 'x') {
            points = sourceDir.x === currDir ? targetSource : sourceTarget;
        }
        else {
            points = sourceDir.y === currDir ? sourceTarget : targetSource;
        }
        if (sourcePosition === targetPosition) {
            const diff = Math.abs(source[dirAccessor] - target[dirAccessor]);
            // if an edge goes from right to right for example (sourcePosition === targetPosition) and the distance between source.x and target.x is less than the offset, the added point and the gapped source/target will overlap. This leads to a weird edge path. To avoid this we add a gapOffset to the source/target
            if (diff <= offset) {
                const gapOffset = Math.min(offset - 1, offset - diff);
                if (sourceDir[dirAccessor] === currDir) {
                    sourceGapOffset[dirAccessor] = (sourceGapped[dirAccessor] > source[dirAccessor] ? -1 : 1) * gapOffset;
                }
                else {
                    targetGapOffset[dirAccessor] = (targetGapped[dirAccessor] > target[dirAccessor] ? -1 : 1) * gapOffset;
                }
            }
        }
        // these are conditions for handling mixed handle positions like Right -> Bottom for example
        if (sourcePosition !== targetPosition) {
            const dirAccessorOpposite = dirAccessor === 'x' ? 'y' : 'x';
            const isSameDir = sourceDir[dirAccessor] === targetDir[dirAccessorOpposite];
            const sourceGtTargetOppo = sourceGapped[dirAccessorOpposite] > targetGapped[dirAccessorOpposite];
            const sourceLtTargetOppo = sourceGapped[dirAccessorOpposite] < targetGapped[dirAccessorOpposite];
            const flipSourceTarget = (sourceDir[dirAccessor] === 1 && ((!isSameDir && sourceGtTargetOppo) || (isSameDir && sourceLtTargetOppo))) ||
                (sourceDir[dirAccessor] !== 1 && ((!isSameDir && sourceLtTargetOppo) || (isSameDir && sourceGtTargetOppo)));
            if (flipSourceTarget) {
                points = dirAccessor === 'x' ? sourceTarget : targetSource;
            }
        }
        const sourceGapPoint = { x: sourceGapped.x + sourceGapOffset.x, y: sourceGapped.y + sourceGapOffset.y };
        const targetGapPoint = { x: targetGapped.x + targetGapOffset.x, y: targetGapped.y + targetGapOffset.y };
        const maxXDistance = Math.max(Math.abs(sourceGapPoint.x - points[0].x), Math.abs(targetGapPoint.x - points[0].x));
        const maxYDistance = Math.max(Math.abs(sourceGapPoint.y - points[0].y), Math.abs(targetGapPoint.y - points[0].y));
        // we want to place the label on the longest segment of the edge
        if (maxXDistance >= maxYDistance) {
            centerX = (sourceGapPoint.x + targetGapPoint.x) / 2;
            centerY = points[0].y;
        }
        else {
            centerX = points[0].x;
            centerY = (sourceGapPoint.y + targetGapPoint.y) / 2;
        }
    }
    const gappedSource = { x: sourceGapped.x + sourceGapOffset.x, y: sourceGapped.y + sourceGapOffset.y };
    const gappedTarget = { x: targetGapped.x + targetGapOffset.x, y: targetGapped.y + targetGapOffset.y };
    const pathPoints = [];
    for (const point of [source, gappedSource, ...points, gappedTarget, target]) {
        const [a, b] = pathPoints.slice(-2);
        // drop b if the path runs straight through it, otherwise it would shrink the bend of the next corner
        if (b && isBetween(a, b, point)) {
            pathPoints.pop();
        }
        pathPoints.push(point);
    }
    return [pathPoints, centerX, centerY, defaultOffsetX, defaultOffsetY];
}
function getBend(a, b, c, size) {
    const bendSize = Math.min(distance(a, b) / 2, distance(b, c) / 2, size);
    const { x, y } = b;
    // no bend
    if ((a.x === x && x === c.x) || (a.y === y && y === c.y)) {
        return `L${x} ${y}`;
    }
    // first segment is horizontal
    if (a.y === y) {
        const xDir = a.x < c.x ? -1 : 1;
        const yDir = a.y < c.y ? 1 : -1;
        return `L ${x + bendSize * xDir},${y}Q ${x},${y} ${x},${y + bendSize * yDir}`;
    }
    const xDir = a.x < c.x ? 1 : -1;
    const yDir = a.y < c.y ? -1 : 1;
    return `L ${x},${y + bendSize * yDir}Q ${x},${y} ${x + bendSize * xDir},${y}`;
}
/**
 * The `getSmoothStepPath` util returns everything you need to render a stepped path
 * between two nodes. The `borderRadius` property can be used to choose how rounded
 * the corners of those steps are.
 * @public
 * @returns A path string you can use in an SVG, the `labelX` and `labelY` position (center of path)
 * and `offsetX`, `offsetY` between source handle and label.
 *
 * - `path`: the path to use in an SVG `<path>` element.
 * - `labelX`: the `x` position you can use to render a label for this edge.
 * - `labelY`: the `y` position you can use to render a label for this edge.
 * - `offsetX`: the absolute difference between the source `x` position and the `x` position of the
 * middle of this path.
 * - `offsetY`: the absolute difference between the source `y` position and the `y` position of the
 * middle of this path.
 * @example
 * ```js
 *  const source = { x: 0, y: 20 };
 *  const target = { x: 150, y: 100 };
 *
 *  const [path, labelX, labelY, offsetX, offsetY] = getSmoothStepPath({
 *    sourceX: source.x,
 *    sourceY: source.y,
 *    sourcePosition: Position.Right,
 *    targetX: target.x,
 *    targetY: target.y,
 *    targetPosition: Position.Left,
 *  });
 * ```
 * @remarks This function returns a tuple (aka a fixed-size array) to make it easier to work with multiple edge paths at once.
 */
function getSmoothStepPath({ sourceX, sourceY, sourcePosition = Position.Bottom, targetX, targetY, targetPosition = Position.Top, borderRadius = 5, centerX, centerY, offset = 20, stepPosition = 0.5, }) {
    const [points, labelX, labelY, offsetX, offsetY] = getPoints({
        source: { x: sourceX, y: sourceY },
        sourcePosition,
        target: { x: targetX, y: targetY },
        targetPosition,
        center: { x: centerX, y: centerY },
        offset,
        stepPosition,
    });
    let path = `M${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length - 1; i++) {
        path += getBend(points[i - 1], points[i], points[i + 1], borderRadius);
    }
    path += `L${points[points.length - 1].x} ${points[points.length - 1].y}`;
    return [path, labelX, labelY, offsetX, offsetY];
}

function isNodeInitialized(node) {
    return (node &&
        !!(node.internals.handleBounds || node.handles?.length) &&
        !!(node.measured.width || node.width || node.initialWidth));
}
function getEdgePosition(params) {
    const { sourceNode, targetNode } = params;
    if (!isNodeInitialized(sourceNode) || !isNodeInitialized(targetNode)) {
        return null;
    }
    const sourceHandleBounds = sourceNode.internals.handleBounds || toHandleBounds(sourceNode.handles);
    const targetHandleBounds = targetNode.internals.handleBounds || toHandleBounds(targetNode.handles);
    const sourceHandle = getHandle$1(sourceHandleBounds?.source ?? [], params.sourceHandle);
    const targetHandle = getHandle$1(
    // when connection type is loose we can define all handles as sources and connect source -> source
    params.connectionMode === ConnectionMode.Strict
        ? targetHandleBounds?.target ?? []
        : (targetHandleBounds?.target ?? []).concat(targetHandleBounds?.source ?? []), params.targetHandle);
    if (!sourceHandle || !targetHandle) {
        params.onError?.('008', errorMessages['error008'](!sourceHandle ? 'source' : 'target', {
            id: params.id,
            sourceHandle: params.sourceHandle,
            targetHandle: params.targetHandle,
        }));
        return null;
    }
    const sourcePosition = sourceHandle?.position || Position.Bottom;
    const targetPosition = targetHandle?.position || Position.Top;
    const source = getHandlePosition(sourceNode, sourceHandle, sourcePosition);
    const target = getHandlePosition(targetNode, targetHandle, targetPosition);
    return {
        sourceX: source.x,
        sourceY: source.y,
        targetX: target.x,
        targetY: target.y,
        sourcePosition,
        targetPosition,
    };
}
function toHandleBounds(handles) {
    if (!handles) {
        return null;
    }
    const source = [];
    const target = [];
    for (const handle of handles) {
        handle.width = handle.width ?? 1;
        handle.height = handle.height ?? 1;
        if (handle.type === 'source') {
            source.push(handle);
        }
        else if (handle.type === 'target') {
            target.push(handle);
        }
    }
    return {
        source,
        target,
    };
}
function getHandlePosition(node, handle, fallbackPosition = Position.Left, center = false) {
    const x = (handle?.x ?? 0) + node.internals.positionAbsolute.x;
    const y = (handle?.y ?? 0) + node.internals.positionAbsolute.y;
    const { width, height } = handle ?? getNodeDimensions(node);
    if (center) {
        return { x: x + width / 2, y: y + height / 2 };
    }
    const position = handle?.position ?? fallbackPosition;
    switch (position) {
        case Position.Top:
            return { x: x + width / 2, y };
        case Position.Right:
            return { x: x + width, y: y + height / 2 };
        case Position.Bottom:
            return { x: x + width / 2, y: y + height };
        case Position.Left:
            return { x, y: y + height / 2 };
    }
}
function getHandle$1(bounds, handleId) {
    if (!bounds) {
        return null;
    }
    // if no handleId is given, we use the first handle, otherwise we check for the id
    return (!handleId ? bounds[0] : bounds.find((d) => d.id === handleId)) || null;
}

function getMarkerId(marker, id) {
    if (!marker) {
        return '';
    }
    if (typeof marker === 'string') {
        return marker;
    }
    const idPrefix = id ? `${id}__` : '';
    return `${idPrefix}${Object.keys(marker)
        .sort()
        .map((key) => `${key}=${marker[key]}`)
        .join('&')}`;
}
function createMarkerIds(edges, { id, defaultColor, defaultMarkerStart, defaultMarkerEnd, }) {
    const ids = new Set();
    return edges
        .reduce((markers, edge) => {
        [edge.markerStart || defaultMarkerStart, edge.markerEnd || defaultMarkerEnd].forEach((marker) => {
            if (marker && typeof marker === 'object') {
                const markerId = getMarkerId(marker, id);
                if (!ids.has(markerId)) {
                    markers.push({ id: markerId, color: marker.color || defaultColor, ...marker });
                    ids.add(markerId);
                }
            }
        });
        return markers;
    }, [])
        .sort((a, b) => a.id.localeCompare(b.id));
}

const SELECTED_NODE_Z = 1000;
const ROOT_PARENT_Z_INCREMENT = 10;
const defaultOptions = {
    nodeOrigin: [0, 0],
    nodeExtent: infiniteExtent,
    elevateNodesOnSelect: true,
    zIndexMode: 'basic',
    defaults: {},
};
const adoptUserNodesDefaultOptions = {
    ...defaultOptions,
    checkEquality: true,
};
function mergeObjects(base, incoming) {
    const result = { ...base };
    for (const key in incoming) {
        if (incoming[key] !== undefined) {
            // typecast is safe here, because we check for undefined
            result[key] = incoming[key];
        }
    }
    return result;
}
function updateAbsolutePositions(nodeLookup, parentLookup, options) {
    const _options = mergeObjects(defaultOptions, options);
    for (const node of nodeLookup.values()) {
        if (node.parentId) {
            updateChildNode(node, nodeLookup, parentLookup, _options);
        }
        else {
            const positionWithOrigin = getNodePositionWithOrigin(node, _options.nodeOrigin);
            const extent = isCoordinateExtent(node.extent) ? node.extent : _options.nodeExtent;
            const clampedPosition = clampPosition(positionWithOrigin, extent, getNodeDimensions(node));
            node.internals.positionAbsolute = clampedPosition;
        }
    }
}
function parseHandles(userNode, internalNode) {
    if (!userNode.handles) {
        return !userNode.measured ? undefined : internalNode?.internals.handleBounds;
    }
    const source = [];
    const target = [];
    for (const handle of userNode.handles) {
        const handleBounds = {
            id: handle.id,
            width: handle.width ?? 1,
            height: handle.height ?? 1,
            nodeId: userNode.id,
            x: handle.x,
            y: handle.y,
            position: handle.position,
            type: handle.type,
        };
        if (handle.type === 'source') {
            source.push(handleBounds);
        }
        else if (handle.type === 'target') {
            target.push(handleBounds);
        }
    }
    return {
        source,
        target,
    };
}
function isManualZIndexMode(zIndexMode) {
    return zIndexMode === 'manual';
}
function adoptUserNodes(nodes, nodeLookup, parentLookup, options = {}) {
    const _options = mergeObjects(adoptUserNodesDefaultOptions, options);
    const rootParentIndex = { i: 0 };
    const tmpLookup = new Map(nodeLookup);
    const selectedNodeZ = _options?.elevateNodesOnSelect && !isManualZIndexMode(_options.zIndexMode) ? SELECTED_NODE_Z : 0;
    let nodesInitialized = nodes.length > 0;
    let hasSelectedNodes = false;
    nodeLookup.clear();
    parentLookup.clear();
    for (const userNode of nodes) {
        let internalNode = tmpLookup.get(userNode.id);
        if (_options.checkEquality && userNode === internalNode?.internals.userNode) {
            nodeLookup.set(userNode.id, internalNode);
        }
        else {
            const positionWithOrigin = getNodePositionWithOrigin(userNode, _options.nodeOrigin);
            const extent = isCoordinateExtent(userNode.extent) ? userNode.extent : _options.nodeExtent;
            const clampedPosition = clampPosition(positionWithOrigin, extent, getNodeDimensions(userNode));
            internalNode = {
                ..._options.defaults,
                ...userNode,
                measured: {
                    width: userNode.measured?.width,
                    height: userNode.measured?.height,
                },
                internals: {
                    positionAbsolute: clampedPosition,
                    // if user re-initializes the node or removes `measured` for whatever reason, we reset the handleBounds so that the node gets re-measured
                    handleBounds: parseHandles(userNode, internalNode),
                    z: calculateZ(userNode, selectedNodeZ, _options.zIndexMode),
                    userNode,
                },
            };
            nodeLookup.set(userNode.id, internalNode);
        }
        if ((internalNode.measured === undefined ||
            internalNode.measured.width === undefined ||
            internalNode.measured.height === undefined) &&
            !internalNode.hidden) {
            nodesInitialized = false;
        }
        if (userNode.parentId) {
            updateChildNode(internalNode, nodeLookup, parentLookup, options, rootParentIndex);
        }
        hasSelectedNodes ||= userNode.selected ?? false;
    }
    return { nodesInitialized, hasSelectedNodes };
}
function updateParentLookup(node, parentLookup) {
    if (!node.parentId) {
        return;
    }
    const childNodes = parentLookup.get(node.parentId);
    if (childNodes) {
        childNodes.set(node.id, node);
    }
    else {
        parentLookup.set(node.parentId, new Map([[node.id, node]]));
    }
}
/**
 * Updates positionAbsolute and zIndex of a child node and the parentLookup.
 */
function updateChildNode(node, nodeLookup, parentLookup, options, rootParentIndex) {
    const { elevateNodesOnSelect, nodeOrigin, nodeExtent, zIndexMode } = mergeObjects(defaultOptions, options);
    const parentId = node.parentId;
    const parentNode = nodeLookup.get(parentId);
    if (!parentNode) {
        console.warn(`Parent node ${parentId} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);
        return;
    }
    updateParentLookup(node, parentLookup);
    // We just want to set the rootParentIndex for the first child
    if (rootParentIndex &&
        !parentNode.parentId &&
        parentNode.internals.rootParentIndex === undefined &&
        zIndexMode === 'auto') {
        parentNode.internals.rootParentIndex = ++rootParentIndex.i;
        parentNode.internals.z = parentNode.internals.z + rootParentIndex.i * ROOT_PARENT_Z_INCREMENT;
    }
    // But we need to update rootParentIndex.i also when parent has not been updated
    if (rootParentIndex && parentNode.internals.rootParentIndex !== undefined) {
        rootParentIndex.i = parentNode.internals.rootParentIndex;
    }
    const selectedNodeZ = elevateNodesOnSelect && !isManualZIndexMode(zIndexMode) ? SELECTED_NODE_Z : 0;
    const { x, y, z } = calculateChildXYZ(node, parentNode, nodeOrigin, nodeExtent, selectedNodeZ, zIndexMode);
    const { positionAbsolute } = node.internals;
    const positionChanged = x !== positionAbsolute.x || y !== positionAbsolute.y;
    if (positionChanged || z !== node.internals.z) {
        // we create a new object to mark the node as updated
        nodeLookup.set(node.id, {
            ...node,
            internals: {
                ...node.internals,
                positionAbsolute: positionChanged ? { x, y } : positionAbsolute,
                z,
            },
        });
    }
}
function calculateZ(node, selectedNodeZ, zIndexMode) {
    const zIndex = isNumeric(node.zIndex) ? node.zIndex : 0;
    if (isManualZIndexMode(zIndexMode)) {
        return zIndex;
    }
    return zIndex + (node.selected ? selectedNodeZ : 0);
}
function calculateChildXYZ(childNode, parentNode, nodeOrigin, nodeExtent, selectedNodeZ, zIndexMode) {
    const { x: parentX, y: parentY } = parentNode.internals.positionAbsolute;
    const childDimensions = getNodeDimensions(childNode);
    const positionWithOrigin = getNodePositionWithOrigin(childNode, nodeOrigin);
    const clampedPosition = isCoordinateExtent(childNode.extent)
        ? clampPosition(positionWithOrigin, childNode.extent, childDimensions)
        : positionWithOrigin;
    let absolutePosition = clampPosition({ x: parentX + clampedPosition.x, y: parentY + clampedPosition.y }, nodeExtent, childDimensions);
    if (childNode.extent === 'parent') {
        absolutePosition = clampPositionToParent(absolutePosition, childDimensions, parentNode);
    }
    const childZ = calculateZ(childNode, selectedNodeZ, zIndexMode);
    const parentZ = parentNode.internals.z ?? 0;
    return {
        x: absolutePosition.x,
        y: absolutePosition.y,
        z: parentZ >= childZ ? parentZ + 1 : childZ,
    };
}
function handleExpandParent(children, nodeLookup, parentLookup, nodeOrigin = [0, 0]) {
    const changes = [];
    const parentExpansions = new Map();
    // determine the expanded rectangle the child nodes would take for each parent
    for (const child of children) {
        const parent = nodeLookup.get(child.parentId);
        if (!parent) {
            continue;
        }
        const parentRect = parentExpansions.get(child.parentId)?.expandedRect ?? nodeToRect(parent);
        const expandedRect = getBoundsOfRects(parentRect, child.rect);
        parentExpansions.set(child.parentId, { expandedRect, parent });
    }
    if (parentExpansions.size > 0) {
        parentExpansions.forEach(({ expandedRect, parent }, parentId) => {
            // determine the position & dimensions of the parent
            const positionAbsolute = parent.internals.positionAbsolute;
            const dimensions = getNodeDimensions(parent);
            const origin = parent.origin ?? nodeOrigin;
            // determine how much the parent expands in width and position
            const xChange = expandedRect.x < positionAbsolute.x ? Math.round(Math.abs(positionAbsolute.x - expandedRect.x)) : 0;
            const yChange = expandedRect.y < positionAbsolute.y ? Math.round(Math.abs(positionAbsolute.y - expandedRect.y)) : 0;
            const newWidth = Math.max(dimensions.width, Math.round(expandedRect.width));
            const newHeight = Math.max(dimensions.height, Math.round(expandedRect.height));
            const widthChange = (newWidth - dimensions.width) * origin[0];
            const heightChange = (newHeight - dimensions.height) * origin[1];
            // We need to correct the position of the parent node if the origin is not [0,0]
            if (xChange > 0 || yChange > 0 || widthChange || heightChange) {
                changes.push({
                    id: parentId,
                    type: 'position',
                    position: {
                        x: parent.position.x - xChange + widthChange,
                        y: parent.position.y - yChange + heightChange,
                    },
                });
                /*
                 * We move all child nodes in the oppsite direction
                 * so the x,y changes of the parent do not move the children
                 */
                parentLookup.get(parentId)?.forEach((childNode) => {
                    if (!children.some((child) => child.id === childNode.id)) {
                        changes.push({
                            id: childNode.id,
                            type: 'position',
                            position: {
                                x: childNode.position.x + xChange,
                                y: childNode.position.y + yChange,
                            },
                        });
                    }
                });
            }
            // We need to correct the dimensions of the parent node if the origin is not [0,0]
            if (dimensions.width < expandedRect.width || dimensions.height < expandedRect.height || xChange || yChange) {
                changes.push({
                    id: parentId,
                    type: 'dimensions',
                    setAttributes: true,
                    dimensions: {
                        width: newWidth + (xChange ? origin[0] * xChange - widthChange : 0),
                        height: newHeight + (yChange ? origin[1] * yChange - heightChange : 0),
                    },
                });
            }
        });
    }
    return changes;
}
function updateNodeInternals(updates, nodeLookup, parentLookup, domNode, nodeOrigin, nodeExtent, zIndexMode) {
    const viewportNode = domNode?.querySelector('.xyflow__viewport');
    let updatedInternals = false;
    if (!viewportNode) {
        return { changes: [], updatedInternals };
    }
    const changes = [];
    const style = window.getComputedStyle(viewportNode);
    const { m22: zoom } = new window.DOMMatrixReadOnly(style.transform);
    // in this array we collect nodes, that might trigger changes (like expanding parent)
    const parentExpandChildren = [];
    for (const update of updates.values()) {
        const node = nodeLookup.get(update.id);
        if (!node) {
            continue;
        }
        if (node.hidden) {
            nodeLookup.set(node.id, {
                ...node,
                internals: {
                    ...node.internals,
                    handleBounds: undefined,
                },
            });
            updatedInternals = true;
            continue;
        }
        const dimensions = getDimensions(update.nodeElement);
        const dimensionChanged = node.measured.width !== dimensions.width || node.measured.height !== dimensions.height;
        const doUpdate = !!(dimensions.width &&
            dimensions.height &&
            (dimensionChanged || !node.internals.handleBounds || update.force));
        if (doUpdate) {
            const nodeBounds = update.nodeElement.getBoundingClientRect();
            const extent = isCoordinateExtent(node.extent) ? node.extent : nodeExtent;
            let { positionAbsolute } = node.internals;
            if (node.parentId && node.extent === 'parent') {
                const parentNode = nodeLookup.get(node.parentId);
                if (parentNode) {
                    positionAbsolute = clampPositionToParent(positionAbsolute, dimensions, parentNode);
                }
            }
            else if (extent) {
                positionAbsolute = clampPosition(positionAbsolute, extent, dimensions);
            }
            const newNode = {
                ...node,
                measured: dimensions,
                internals: {
                    ...node.internals,
                    positionAbsolute,
                    handleBounds: {
                        source: getHandleBounds('source', update.nodeElement, nodeBounds, zoom, node.id),
                        target: getHandleBounds('target', update.nodeElement, nodeBounds, zoom, node.id),
                    },
                },
            };
            nodeLookup.set(node.id, newNode);
            if (node.parentId) {
                updateChildNode(newNode, nodeLookup, parentLookup, { nodeOrigin, zIndexMode });
            }
            updatedInternals = true;
            if (dimensionChanged) {
                changes.push({
                    id: node.id,
                    type: 'dimensions',
                    dimensions,
                });
                if (node.expandParent && node.parentId) {
                    parentExpandChildren.push({
                        id: node.id,
                        parentId: node.parentId,
                        rect: nodeToRect(newNode, nodeOrigin),
                    });
                }
            }
        }
    }
    if (parentExpandChildren.length > 0) {
        const parentExpandChanges = handleExpandParent(parentExpandChildren, nodeLookup, parentLookup, nodeOrigin);
        changes.push(...parentExpandChanges);
    }
    return { changes, updatedInternals };
}
async function panBy({ delta, panZoom, transform, translateExtent, width, height, }) {
    if (!panZoom || (!delta.x && !delta.y)) {
        return false;
    }
    const nextViewport = await panZoom.setViewportConstrained({
        x: transform[0] + delta.x,
        y: transform[1] + delta.y,
        zoom: transform[2],
    }, [
        [0, 0],
        [width, height],
    ], translateExtent);
    const transformChanged = !!nextViewport &&
        (nextViewport.x !== transform[0] || nextViewport.y !== transform[1] || nextViewport.k !== transform[2]);
    return transformChanged;
}
/**
 * this function adds the connection to the connectionLookup
 * at the following keys: nodeId-type-handleId, nodeId-type and nodeId
 * @param type type of the connection
 * @param connection connection that should be added to the lookup
 * @param connectionKey at which key the connection should be added
 * @param connectionLookup reference to the connection lookup
 * @param nodeId nodeId of the connection
 * @param handleId handleId of the connection
 */
function addConnectionToLookup(type, connection, connectionKey, connectionLookup, nodeId, handleId) {
    /*
     * We add the connection to the connectionLookup at the following keys
     * 1. nodeId, 2. nodeId-type, 3. nodeId-type-handleId
     * If the key already exists, we add the connection to the existing map
     */
    let key = nodeId;
    const nodeMap = connectionLookup.get(key) || new Map();
    connectionLookup.set(key, nodeMap.set(connectionKey, connection));
    key = `${nodeId}-${type}`;
    const typeMap = connectionLookup.get(key) || new Map();
    connectionLookup.set(key, typeMap.set(connectionKey, connection));
    if (handleId) {
        key = `${nodeId}-${type}-${handleId}`;
        const handleMap = connectionLookup.get(key) || new Map();
        connectionLookup.set(key, handleMap.set(connectionKey, connection));
    }
}
function updateConnectionLookup(connectionLookup, edgeLookup, edges) {
    connectionLookup.clear();
    edgeLookup.clear();
    for (const edge of edges) {
        const { source: sourceNode, target: targetNode, sourceHandle = null, targetHandle = null } = edge;
        const connection = { edgeId: edge.id, source: sourceNode, target: targetNode, sourceHandle, targetHandle };
        const sourceKey = `${sourceNode}-${sourceHandle}--${targetNode}-${targetHandle}`;
        const targetKey = `${targetNode}-${targetHandle}--${sourceNode}-${sourceHandle}`;
        addConnectionToLookup('source', connection, targetKey, connectionLookup, sourceNode, sourceHandle);
        addConnectionToLookup('target', connection, sourceKey, connectionLookup, targetNode, targetHandle);
        edgeLookup.set(edge.id, edge);
    }
}

function isParentSelected(node, nodeLookup) {
    if (!node.parentId) {
        return false;
    }
    const parentNode = nodeLookup.get(node.parentId);
    if (!parentNode) {
        return false;
    }
    if (parentNode.selected) {
        return true;
    }
    return isParentSelected(parentNode, nodeLookup);
}
function hasSelector(target, selector, domNode) {
    let current = target;
    do {
        if (current?.matches?.(selector))
            return true;
        if (current === domNode)
            return false;
        current = current?.parentElement;
    } while (current);
    return false;
}
// looks for all selected nodes and created a NodeDragItem for each of them
function getDragItems(nodeLookup, nodesDraggable, mousePos, nodeId, onlyDragNode) {
    const dragItems = new Map();
    for (const [id, node] of nodeLookup) {
        // if onlyDragNode is true, only the grabbed node gets dragged, otherwise all selected nodes are dragged with it
        const isDragged = onlyDragNode ? node.id === nodeId : node.selected || node.id === nodeId;
        if (isDragged &&
            (onlyDragNode || !node.parentId || !isParentSelected(node, nodeLookup)) &&
            (node.draggable || (nodesDraggable && typeof node.draggable === 'undefined'))) {
            const internalNode = nodeLookup.get(id);
            if (internalNode) {
                dragItems.set(id, {
                    id,
                    position: internalNode.position || { x: 0, y: 0 },
                    distance: {
                        x: mousePos.x - internalNode.internals.positionAbsolute.x,
                        y: mousePos.y - internalNode.internals.positionAbsolute.y,
                    },
                    extent: internalNode.extent,
                    parentId: internalNode.parentId,
                    origin: internalNode.origin,
                    expandParent: internalNode.expandParent,
                    internals: {
                        positionAbsolute: internalNode.internals.positionAbsolute || { x: 0, y: 0 },
                    },
                    measured: {
                        width: internalNode.measured.width ?? 0,
                        height: internalNode.measured.height ?? 0,
                    },
                });
            }
        }
    }
    return dragItems;
}
/*
 * returns two params:
 * 1. the dragged node (or the first of the list, if we are dragging a node selection)
 * 2. array of selected nodes (for multi selections)
 */
function getEventHandlerParams({ nodeId, dragItems, nodeLookup, dragging = true, }) {
    const nodesFromDragItems = [];
    for (const [id, dragItem] of dragItems) {
        const node = nodeLookup.get(id)?.internals.userNode;
        if (node) {
            nodesFromDragItems.push({
                ...node,
                position: dragItem.position,
                dragging,
            });
        }
    }
    if (!nodeId) {
        return [nodesFromDragItems[0], nodesFromDragItems];
    }
    const node = nodeLookup.get(nodeId)?.internals.userNode;
    return [
        !node
            ? nodesFromDragItems[0]
            : {
                ...node,
                position: dragItems.get(nodeId)?.position || node.position,
                dragging,
            },
        nodesFromDragItems,
    ];
}
/**
 * If a selection is being dragged we want to apply the same snap offset to all nodes in the selection.
 * This function calculates the snap offset based on the first node in the selection.
 */
function calculateSnapOffset({ dragItems, snapGrid, x, y, }) {
    const refDragItem = dragItems.values().next().value;
    if (!refDragItem) {
        return null;
    }
    const refPos = {
        x: x - refDragItem.distance.x,
        y: y - refDragItem.distance.y,
    };
    const refPosSnapped = snapPosition(refPos, snapGrid);
    return {
        x: refPosSnapped.x - refPos.x,
        y: refPosSnapped.y - refPos.y,
    };
}

function XYDrag({ onNodeMouseDown, getStoreItems, onDragStart, onDrag, onDragStop, }) {
    let lastPos = { x: null, y: null };
    let autoPanId = 0;
    let dragItems = new Map();
    let autoPanStarted = false;
    let mousePosition = { x: 0, y: 0 };
    let containerBounds = null;
    let dragStarted = false;
    let d3Selection = null;
    let abortDrag = false; // prevents unintentional dragging on multitouch
    let nodePositionsChanged = false;
    // we store the last drag event to be able to use it in the update function
    let dragEvent = null;
    // public functions
    function update({ noDragClassName, handleSelector, domNode, isSelectable, nodeId, nodeClickDistance = 0, }) {
        d3Selection = select(domNode);
        function updateNodes({ x, y }) {
            const { nodeLookup, nodeExtent, snapGrid, snapToGrid, nodeOrigin, onNodeDrag, onSelectionDrag, onError, updateNodePositions, } = getStoreItems();
            lastPos = { x, y };
            let hasChange = false;
            const isMultiDrag = dragItems.size > 1;
            const nodesBox = isMultiDrag && nodeExtent ? rectToBox(getInternalNodesBounds(dragItems)) : null;
            const multiDragSnapOffset = isMultiDrag && snapToGrid
                ? calculateSnapOffset({
                    dragItems,
                    snapGrid,
                    x,
                    y,
                })
                : null;
            for (const [id, dragItem] of dragItems) {
                /*
                 * if the node is not in the nodeLookup anymore, it was probably deleted while dragging
                 */
                if (!nodeLookup.has(id)) {
                    continue;
                }
                let nextPosition = { x: x - dragItem.distance.x, y: y - dragItem.distance.y };
                if (snapToGrid) {
                    nextPosition = multiDragSnapOffset
                        ? {
                            x: Math.round(nextPosition.x + multiDragSnapOffset.x),
                            y: Math.round(nextPosition.y + multiDragSnapOffset.y),
                        }
                        : snapPosition(nextPosition, snapGrid);
                }
                let adjustedNodeExtent = null;
                if (isMultiDrag && nodeExtent && !dragItem.extent && nodesBox) {
                    const { positionAbsolute } = dragItem.internals;
                    const x1 = positionAbsolute.x - nodesBox.x + nodeExtent[0][0];
                    const x2 = positionAbsolute.x + dragItem.measured.width - nodesBox.x2 + nodeExtent[1][0];
                    const y1 = positionAbsolute.y - nodesBox.y + nodeExtent[0][1];
                    const y2 = positionAbsolute.y + dragItem.measured.height - nodesBox.y2 + nodeExtent[1][1];
                    adjustedNodeExtent = [
                        [x1, y1],
                        [x2, y2],
                    ];
                }
                const { position, positionAbsolute } = calculateNodePosition({
                    nodeId: id,
                    nextPosition,
                    nodeLookup,
                    nodeExtent: adjustedNodeExtent ? adjustedNodeExtent : nodeExtent,
                    nodeOrigin,
                    onError,
                });
                // we want to make sure that we only fire a change event when there is a change
                hasChange = hasChange || dragItem.position.x !== position.x || dragItem.position.y !== position.y;
                dragItem.position = position;
                dragItem.internals.positionAbsolute = positionAbsolute;
            }
            nodePositionsChanged = nodePositionsChanged || hasChange;
            if (!hasChange) {
                return;
            }
            updateNodePositions(dragItems, true);
            if (dragEvent && (onDrag || onNodeDrag || (!nodeId && onSelectionDrag))) {
                const [currentNode, currentNodes] = getEventHandlerParams({
                    nodeId,
                    dragItems,
                    nodeLookup,
                });
                onDrag?.(dragEvent, dragItems, currentNode, currentNodes);
                onNodeDrag?.(dragEvent, currentNode, currentNodes);
                if (!nodeId) {
                    onSelectionDrag?.(dragEvent, currentNodes);
                }
            }
        }
        async function autoPan() {
            if (!containerBounds) {
                return;
            }
            const { transform, panBy, autoPanSpeed, autoPanOnNodeDrag } = getStoreItems();
            if (!autoPanOnNodeDrag) {
                autoPanStarted = false;
                cancelAnimationFrame(autoPanId);
                return;
            }
            const [xMovement, yMovement] = calcAutoPan(mousePosition, containerBounds, autoPanSpeed);
            if (xMovement !== 0 || yMovement !== 0) {
                lastPos.x = (lastPos.x ?? 0) - xMovement / transform[2];
                lastPos.y = (lastPos.y ?? 0) - yMovement / transform[2];
                if (await panBy({ x: xMovement, y: yMovement })) {
                    updateNodes(lastPos);
                }
            }
            autoPanId = requestAnimationFrame(autoPan);
        }
        function startDrag(event) {
            const { nodeLookup, multiSelectionActive, nodesDraggable, transform, snapGrid, snapToGrid, selectNodesOnDrag, onNodeDragStart, onSelectionDragStart, unselectNodesAndEdges, } = getStoreItems();
            dragStarted = true;
            // if a node is being dragged that is not currently selected, we only want to drag that node and not the rest of the selection
            const isUnselectedNodeDrag = !!nodeId && !multiSelectionActive && !nodeLookup.get(nodeId)?.selected;
            if ((!selectNodesOnDrag || !isSelectable) && !multiSelectionActive && nodeId) {
                if (!nodeLookup.get(nodeId)?.selected) {
                    // we need to reset selected nodes when selectNodesOnDrag=false
                    unselectNodesAndEdges();
                }
            }
            if (isSelectable && selectNodesOnDrag && nodeId) {
                onNodeMouseDown?.(nodeId);
            }
            const pointerPos = getPointerPosition(event.sourceEvent, { transform, snapGrid, snapToGrid, containerBounds });
            lastPos = pointerPos;
            dragItems = getDragItems(nodeLookup, nodesDraggable, pointerPos, nodeId, isUnselectedNodeDrag);
            if (dragItems.size > 0 && (onDragStart || onNodeDragStart || (!nodeId && onSelectionDragStart))) {
                const [currentNode, currentNodes] = getEventHandlerParams({
                    nodeId,
                    dragItems,
                    nodeLookup,
                });
                onDragStart?.(event.sourceEvent, dragItems, currentNode, currentNodes);
                onNodeDragStart?.(event.sourceEvent, currentNode, currentNodes);
                if (!nodeId) {
                    onSelectionDragStart?.(event.sourceEvent, currentNodes);
                }
            }
        }
        const d3DragInstance = drag()
            .clickDistance(nodeClickDistance)
            .on('start', (event) => {
            const { domNode, nodeDragThreshold, transform, snapGrid, snapToGrid } = getStoreItems();
            containerBounds = domNode?.getBoundingClientRect() || null;
            abortDrag = false;
            nodePositionsChanged = false;
            dragEvent = event.sourceEvent;
            if (nodeDragThreshold === 0) {
                startDrag(event);
            }
            const pointerPos = getPointerPosition(event.sourceEvent, { transform, snapGrid, snapToGrid, containerBounds });
            lastPos = pointerPos;
            mousePosition = getEventPosition(event.sourceEvent, containerBounds);
        })
            .on('drag', (event) => {
            const { autoPanOnNodeDrag, transform, snapGrid, snapToGrid, nodeDragThreshold, nodeLookup } = getStoreItems();
            const pointerPos = getPointerPosition(event.sourceEvent, { transform, snapGrid, snapToGrid, containerBounds });
            dragEvent = event.sourceEvent;
            if ((event.sourceEvent.type === 'touchmove' && event.sourceEvent.touches.length > 1) ||
                // if user deletes a node while dragging, we need to abort the drag to prevent errors
                (nodeId && !nodeLookup.has(nodeId))) {
                abortDrag = true;
            }
            if (abortDrag) {
                return;
            }
            if (!autoPanStarted && autoPanOnNodeDrag && dragStarted) {
                autoPanStarted = true;
                autoPan();
            }
            if (!dragStarted) {
                // Calculate distance in client coordinates for consistent drag threshold behavior across zoom levels
                const currentMousePosition = getEventPosition(event.sourceEvent, containerBounds);
                const x = currentMousePosition.x - mousePosition.x;
                const y = currentMousePosition.y - mousePosition.y;
                const distance = Math.sqrt(x * x + y * y);
                if (distance > nodeDragThreshold) {
                    startDrag(event);
                }
            }
            // skip events without movement
            if ((lastPos.x !== pointerPos.xSnapped || lastPos.y !== pointerPos.ySnapped) && dragItems && dragStarted) {
                mousePosition = getEventPosition(event.sourceEvent, containerBounds);
                updateNodes(pointerPos);
            }
        })
            .on('end', (event) => {
            if (!dragStarted || abortDrag) {
                if (abortDrag && dragItems.size > 0) {
                    getStoreItems().updateNodePositions(dragItems, false);
                }
                return;
            }
            autoPanStarted = false;
            dragStarted = false;
            cancelAnimationFrame(autoPanId);
            if (dragItems.size > 0) {
                const { nodeLookup, updateNodePositions, onNodeDragStop, onSelectionDragStop } = getStoreItems();
                if (nodePositionsChanged) {
                    updateNodePositions(dragItems, false);
                    nodePositionsChanged = false;
                }
                if (onDragStop || onNodeDragStop || (!nodeId && onSelectionDragStop)) {
                    const [currentNode, currentNodes] = getEventHandlerParams({
                        nodeId,
                        dragItems,
                        nodeLookup,
                        dragging: false,
                    });
                    onDragStop?.(event.sourceEvent, dragItems, currentNode, currentNodes);
                    onNodeDragStop?.(event.sourceEvent, currentNode, currentNodes);
                    if (!nodeId) {
                        onSelectionDragStop?.(event.sourceEvent, currentNodes);
                    }
                }
            }
        })
            .filter((event) => {
            const target = event.target;
            const isDraggable = !event.button &&
                (!noDragClassName || !hasSelector(target, `.${noDragClassName}`, domNode)) &&
                (!handleSelector || hasSelector(target, handleSelector, domNode));
            return isDraggable;
        });
        d3Selection.call(d3DragInstance);
    }
    function destroy() {
        d3Selection?.on('.drag', null);
    }
    return {
        update,
        destroy,
    };
}

function getNodesWithinDistance(position, nodeLookup, distance) {
    const nodes = [];
    const rect = {
        x: position.x - distance,
        y: position.y - distance,
        width: distance * 2,
        height: distance * 2,
    };
    for (const node of nodeLookup.values()) {
        if (getOverlappingArea(rect, nodeToRect(node)) > 0) {
            nodes.push(node);
        }
    }
    return nodes;
}
/*
 * this distance is used for the area around the user pointer
 * while doing a connection for finding the closest nodes
 */
const ADDITIONAL_DISTANCE = 250;
function getClosestHandle(position, connectionRadius, nodeLookup, fromHandle) {
    let closestHandles = [];
    let minDistance = Infinity;
    const closeNodes = getNodesWithinDistance(position, nodeLookup, connectionRadius + ADDITIONAL_DISTANCE);
    for (const node of closeNodes) {
        const allHandles = [...(node.internals.handleBounds?.source ?? []), ...(node.internals.handleBounds?.target ?? [])];
        for (const handle of allHandles) {
            // if the handle is the same as the fromHandle we skip it
            if (fromHandle.nodeId === handle.nodeId && fromHandle.type === handle.type && fromHandle.id === handle.id) {
                continue;
            }
            // determine absolute position of the handle
            const { x, y } = getHandlePosition(node, handle, handle.position, true);
            const distance = Math.sqrt(Math.pow(x - position.x, 2) + Math.pow(y - position.y, 2));
            if (distance > connectionRadius) {
                continue;
            }
            if (distance < minDistance) {
                closestHandles = [{ ...handle, x, y }];
                minDistance = distance;
            }
            else if (distance === minDistance) {
                // when multiple handles are on the same distance we collect all of them
                closestHandles.push({ ...handle, x, y });
            }
        }
    }
    if (!closestHandles.length) {
        return null;
    }
    // when multiple handles overlay each other we prefer the opposite handle
    if (closestHandles.length > 1) {
        const oppositeHandleType = fromHandle.type === 'source' ? 'target' : 'source';
        return closestHandles.find((handle) => handle.type === oppositeHandleType) ?? closestHandles[0];
    }
    return closestHandles[0];
}
function getHandle(nodeId, handleType, handleId, nodeLookup, connectionMode, withAbsolutePosition = false) {
    const node = nodeLookup.get(nodeId);
    if (!node) {
        return null;
    }
    const handles = connectionMode === 'strict'
        ? node.internals.handleBounds?.[handleType]
        : [...(node.internals.handleBounds?.source ?? []), ...(node.internals.handleBounds?.target ?? [])];
    const handle = (handleId ? handles?.find((h) => h.id === handleId) : handles?.[0]) ?? null;
    return handle && withAbsolutePosition
        ? { ...handle, ...getHandlePosition(node, handle, handle.position, true) }
        : handle;
}
function getHandleType(edgeUpdaterType, handleDomNode) {
    if (edgeUpdaterType) {
        return edgeUpdaterType;
    }
    else if (handleDomNode?.classList.contains('target')) {
        return 'target';
    }
    else if (handleDomNode?.classList.contains('source')) {
        return 'source';
    }
    return null;
}
function isConnectionValid(isInsideConnectionRadius, isHandleValid) {
    let isValid = null;
    if (isHandleValid) {
        isValid = true;
    }
    else if (isInsideConnectionRadius && !isHandleValid) {
        isValid = false;
    }
    return isValid;
}

const alwaysValid = () => true;
function onPointerDown(event, { connectionMode, connectionRadius, handleId, nodeId, edgeUpdaterType, isTarget, domNode, nodeLookup, lib, autoPanOnConnect, flowId, panBy, cancelConnection, onConnectStart, onConnect, onConnectEnd, isValidConnection = alwaysValid, onReconnectEnd, updateConnection, getTransform, getFromHandle, autoPanSpeed, dragThreshold = 1, handleDomNode, }) {
    // when xyflow is used inside a shadow root we can't use document
    const doc = getHostForElement(event.target);
    let autoPanId = 0;
    let closestHandle;
    const { x, y } = getEventPosition(event);
    const handleType = getHandleType(edgeUpdaterType, handleDomNode);
    const containerBounds = domNode?.getBoundingClientRect();
    let connectionStarted = false;
    if (!containerBounds || !handleType) {
        return;
    }
    const fromHandleInternal = getHandle(nodeId, handleType, handleId, nodeLookup, connectionMode);
    if (!fromHandleInternal) {
        return;
    }
    let position = getEventPosition(event, containerBounds);
    let autoPanStarted = false;
    let connection = null;
    let isValid = false;
    let resultHandleDomNode = null;
    // when the user is moving the mouse close to the edge of the canvas while connecting we move the canvas
    function autoPan() {
        if (!autoPanOnConnect || !containerBounds) {
            return;
        }
        const [x, y] = calcAutoPan(position, containerBounds, autoPanSpeed);
        panBy({ x, y });
        autoPanId = requestAnimationFrame(autoPan);
    }
    // Stays the same for all consecutive pointermove events
    const fromHandle = {
        ...fromHandleInternal,
        nodeId,
        type: handleType,
        position: fromHandleInternal.position,
    };
    const fromInternalNode = nodeLookup.get(nodeId);
    const from = getHandlePosition(fromInternalNode, fromHandle, Position.Left, true);
    let previousConnection = {
        inProgress: true,
        isValid: null,
        from,
        fromHandle,
        fromPosition: fromHandle.position,
        fromNode: fromInternalNode,
        to: position,
        toHandle: null,
        toPosition: oppositePosition[fromHandle.position],
        toNode: null,
        pointer: position,
    };
    function startConnection() {
        connectionStarted = true;
        updateConnection(previousConnection);
        onConnectStart?.(event, { nodeId, handleId, handleType });
    }
    if (dragThreshold === 0) {
        startConnection();
    }
    function onPointerMove(event) {
        if (!connectionStarted) {
            const { x: evtX, y: evtY } = getEventPosition(event);
            const dx = evtX - x;
            const dy = evtY - y;
            const nextConnectionStarted = dx * dx + dy * dy > dragThreshold * dragThreshold;
            if (!nextConnectionStarted) {
                return;
            }
            startConnection();
        }
        if (!getFromHandle() || !fromHandle) {
            onPointerUp(event);
            return;
        }
        const transform = getTransform();
        position = getEventPosition(event, containerBounds);
        closestHandle = getClosestHandle(pointToRendererPoint(position, transform, false, [1, 1]), connectionRadius, nodeLookup, fromHandle);
        if (!autoPanStarted) {
            autoPan();
            autoPanStarted = true;
        }
        const result = isValidHandle(event, {
            handle: closestHandle,
            connectionMode,
            fromNodeId: nodeId,
            fromHandleId: handleId,
            fromType: isTarget ? 'target' : 'source',
            isValidConnection,
            doc,
            lib,
            flowId,
            nodeLookup,
        });
        resultHandleDomNode = result.handleDomNode;
        connection = result.connection;
        isValid = isConnectionValid(!!closestHandle, result.isValid);
        const fromInternalNode = nodeLookup.get(nodeId);
        const from = fromInternalNode
            ? getHandlePosition(fromInternalNode, fromHandle, Position.Left, true)
            : previousConnection.from;
        const newConnection = {
            ...previousConnection,
            from,
            isValid,
            to: result.toHandle && isValid
                ? rendererPointToPoint({ x: result.toHandle.x, y: result.toHandle.y }, transform)
                : position,
            toHandle: result.toHandle,
            toPosition: isValid && result.toHandle ? result.toHandle.position : oppositePosition[fromHandle.position],
            toNode: result.toHandle ? nodeLookup.get(result.toHandle.nodeId) : null,
            pointer: position,
        };
        updateConnection(newConnection);
        previousConnection = newConnection;
    }
    function onPointerUp(event) {
        // Prevent multi-touch aborting connection
        if ('touches' in event && event.touches.length > 0) {
            return;
        }
        if (connectionStarted) {
            if ((closestHandle || resultHandleDomNode) && connection && isValid) {
                onConnect?.(connection);
            }
            /*
             * it's important to get a fresh reference from the store here
             * in order to get the latest state of onConnectEnd
             */
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { inProgress, ...connectionState } = previousConnection;
            const finalConnectionState = {
                ...connectionState,
                toPosition: previousConnection.toHandle ? previousConnection.toPosition : null,
            };
            onConnectEnd?.(event, finalConnectionState);
            if (edgeUpdaterType) {
                onReconnectEnd?.(event, finalConnectionState);
            }
        }
        cancelConnection();
        cancelAnimationFrame(autoPanId);
        autoPanStarted = false;
        isValid = false;
        connection = null;
        resultHandleDomNode = null;
        doc.removeEventListener('mousemove', onPointerMove);
        doc.removeEventListener('mouseup', onPointerUp);
        doc.removeEventListener('touchmove', onPointerMove);
        doc.removeEventListener('touchend', onPointerUp);
    }
    doc.addEventListener('mousemove', onPointerMove);
    doc.addEventListener('mouseup', onPointerUp);
    doc.addEventListener('touchmove', onPointerMove);
    doc.addEventListener('touchend', onPointerUp);
}
// checks if  and returns connection in form of an object { source: 123, target: 312 }
function isValidHandle(event, { handle, connectionMode, fromNodeId, fromHandleId, fromType, doc, lib, flowId, isValidConnection = alwaysValid, nodeLookup, }) {
    const isTarget = fromType === 'target';
    const handleDomNode = handle
        ? doc.querySelector(`.${lib}-flow__handle[data-id="${flowId}-${handle?.nodeId}-${handle?.id}-${handle?.type}"]`)
        : null;
    const { x, y } = getEventPosition(event);
    const handleBelow = doc.elementFromPoint(x, y);
    /*
     * we always want to prioritize the handle below the mouse cursor over the closest distance handle,
     * because it could be that the center of another handle is closer to the mouse pointer than the handle below the cursor
     */
    const handleToCheck = handleBelow?.classList.contains(`${lib}-flow__handle`) ? handleBelow : handleDomNode;
    const result = {
        handleDomNode: handleToCheck,
        isValid: false,
        connection: null,
        toHandle: null,
    };
    if (handleToCheck) {
        const handleType = getHandleType(undefined, handleToCheck);
        const handleNodeId = handleToCheck.getAttribute('data-nodeid');
        const handleId = handleToCheck.getAttribute('data-handleid');
        const connectable = handleToCheck.classList.contains('connectable');
        const connectableEnd = handleToCheck.classList.contains('connectableend');
        if (!handleNodeId || !handleType) {
            return result;
        }
        const connection = {
            source: isTarget ? handleNodeId : fromNodeId,
            sourceHandle: isTarget ? handleId : fromHandleId,
            target: isTarget ? fromNodeId : handleNodeId,
            targetHandle: isTarget ? fromHandleId : handleId,
        };
        result.connection = connection;
        const isConnectable = connectable && connectableEnd;
        // in strict mode we don't allow target to target or source to source connections
        const isValid = isConnectable &&
            (connectionMode === ConnectionMode.Strict
                ? (isTarget && handleType === 'source') || (!isTarget && handleType === 'target')
                : handleNodeId !== fromNodeId || handleId !== fromHandleId);
        result.isValid = isValid && isValidConnection(connection);
        result.toHandle = getHandle(handleNodeId, handleType, handleId, nodeLookup, connectionMode, true);
    }
    return result;
}
const XYHandle = {
    onPointerDown,
    isValid: isValidHandle,
};

function XYMinimap({ domNode, panZoom, getTransform, getViewScale }) {
    const selection = select(domNode);
    function update({ translateExtent, width, height, zoomStep = 1, pannable = true, zoomable = true, inversePan = false, }) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const zoomHandler = (event) => {
            if (event.sourceEvent.type !== 'wheel' || !panZoom) {
                return;
            }
            const transform = getTransform();
            const factor = event.sourceEvent.ctrlKey && isMacOs() ? 10 : 1;
            const pinchDelta = -event.sourceEvent.deltaY *
                (event.sourceEvent.deltaMode === 1 ? 0.05 : event.sourceEvent.deltaMode ? 1 : 0.002) *
                zoomStep;
            const nextZoom = transform[2] * Math.pow(2, pinchDelta * factor);
            panZoom.scaleTo(nextZoom);
        };
        let panStart = [0, 0];
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const panStartHandler = (event) => {
            if (event.sourceEvent.type === 'mousedown' || event.sourceEvent.type === 'touchstart') {
                panStart = [
                    event.sourceEvent.clientX ?? event.sourceEvent.touches[0].clientX,
                    event.sourceEvent.clientY ?? event.sourceEvent.touches[0].clientY,
                ];
            }
        };
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const panHandler = (event) => {
            const transform = getTransform();
            if ((event.sourceEvent.type !== 'mousemove' && event.sourceEvent.type !== 'touchmove') || !panZoom) {
                return;
            }
            const panCurrent = [
                event.sourceEvent.clientX ?? event.sourceEvent.touches[0].clientX,
                event.sourceEvent.clientY ?? event.sourceEvent.touches[0].clientY,
            ];
            const panDelta = [panCurrent[0] - panStart[0], panCurrent[1] - panStart[1]];
            panStart = panCurrent;
            const moveScale = getViewScale() * Math.max(transform[2], Math.log(transform[2])) * (inversePan ? -1 : 1);
            const position = {
                x: transform[0] - panDelta[0] * moveScale,
                y: transform[1] - panDelta[1] * moveScale,
            };
            const extent = [
                [0, 0],
                [width, height],
            ];
            panZoom.setViewportConstrained({
                x: position.x,
                y: position.y,
                zoom: transform[2],
            }, extent, translateExtent);
        };
        const zoomAndPanHandler = zoom()
            .on('start', panStartHandler)
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-ignore
            .on('zoom', pannable ? panHandler : null)
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-ignore
            .on('zoom.wheel', zoomable ? zoomHandler : null);
        selection.call(zoomAndPanHandler, {});
    }
    function destroy() {
        selection.on('zoom', null);
    }
    return {
        update,
        destroy,
        pointer,
    };
}

/* eslint-disable @typescript-eslint/no-explicit-any */
const transformToViewport = (transform) => ({
    x: transform.x,
    y: transform.y,
    zoom: transform.k,
});
const viewportToTransform = ({ x, y, zoom }) => identity$1.translate(x, y).scale(zoom);
const isWrappedWithClass = (event, className) => event.target.closest(`.${className}`);
const isRightClickPan = (panOnDrag, usedButton) => usedButton === 2 && Array.isArray(panOnDrag) && panOnDrag.includes(2);
// taken from d3-ease: https://github.com/d3/d3-ease/blob/main/src/cubic.js
const defaultEase = (t) => ((t *= 2) <= 1 ? t * t * t : (t -= 2) * t * t + 2) / 2;
const getD3Transition = (selection, duration = 0, ease = defaultEase, onEnd = () => { }) => {
    const hasDuration = typeof duration === 'number' && duration > 0;
    if (!hasDuration) {
        onEnd();
    }
    return hasDuration ? selection.transition().duration(duration).ease(ease).on('end', onEnd) : selection;
};
const wheelDelta = (event) => {
    const factor = event.ctrlKey && isMacOs() ? 10 : 1;
    return -event.deltaY * (event.deltaMode === 1 ? 0.05 : event.deltaMode ? 1 : 0.002) * factor;
};

function createPanOnScrollHandler({ zoomPanValues, noWheelClassName, d3Selection, d3Zoom, panOnScrollMode, panOnScrollSpeed, zoomOnPinch, onPanZoomStart, onPanZoom, onPanZoomEnd, }) {
    return (event) => {
        if (isWrappedWithClass(event, noWheelClassName)) {
            if (event.ctrlKey) {
                event.preventDefault(); // stop native page zoom for pinch zooming
            }
            return false;
        }
        event.preventDefault();
        event.stopImmediatePropagation();
        const currentZoom = d3Selection.property('__zoom').k || 1;
        // macos sets ctrlKey=true for pinch gesture on a trackpad
        if (event.ctrlKey && zoomOnPinch) {
            const point = pointer(event);
            const pinchDelta = wheelDelta(event);
            const zoom = currentZoom * Math.pow(2, pinchDelta);
            // @ts-ignore
            d3Zoom.scaleTo(d3Selection, zoom, point, event);
            return;
        }
        /*
         * increase scroll speed in firefox
         * firefox: deltaMode === 1; chrome: deltaMode === 0
         */
        const deltaNormalize = event.deltaMode === 1 ? 20 : 1;
        let deltaX = panOnScrollMode === PanOnScrollMode.Vertical ? 0 : event.deltaX * deltaNormalize;
        let deltaY = panOnScrollMode === PanOnScrollMode.Horizontal ? 0 : event.deltaY * deltaNormalize;
        // this enables vertical scrolling with shift + scroll on windows
        if (!isMacOs() && event.shiftKey && panOnScrollMode !== PanOnScrollMode.Vertical) {
            deltaX = event.deltaY * deltaNormalize;
            deltaY = 0;
        }
        d3Zoom.translateBy(d3Selection, -(deltaX / currentZoom) * panOnScrollSpeed, -(deltaY / currentZoom) * panOnScrollSpeed, 
        // @ts-ignore
        { internal: true });
        const nextViewport = transformToViewport(d3Selection.property('__zoom'));
        clearTimeout(zoomPanValues.panScrollTimeout);
        /*
         * for pan on scroll we need to handle the event calls on our own
         * we can't use the start, zoom and end events from d3-zoom
         * because start and move gets called on every scroll event and not once at the beginning
         */
        if (!zoomPanValues.isPanScrolling) {
            zoomPanValues.isPanScrolling = true;
            onPanZoomStart?.(event, nextViewport);
        }
        else {
            onPanZoom?.(event, nextViewport);
        }
        zoomPanValues.panScrollTimeout = setTimeout(() => {
            onPanZoomEnd?.(event, nextViewport);
            zoomPanValues.isPanScrolling = false;
        }, 150);
    };
}
function createZoomOnScrollHandler({ noWheelClassName, preventScrolling, d3ZoomHandler }) {
    return function (event, d) {
        const isWheel = event.type === 'wheel';
        // we still want to enable pinch zooming even if preventScrolling is set to false
        const preventZoom = !preventScrolling && isWheel && !event.ctrlKey;
        const hasNoWheelClass = isWrappedWithClass(event, noWheelClassName);
        // if user is pinch zooming above a nowheel element, we don't want the browser to zoom
        if (event.ctrlKey && isWheel && hasNoWheelClass) {
            event.preventDefault();
        }
        if (preventZoom || hasNoWheelClass) {
            return null;
        }
        event.preventDefault();
        d3ZoomHandler.call(this, event, d);
    };
}
function createPanZoomStartHandler({ zoomPanValues, onDraggingChange, onPanZoomStart }) {
    return (event) => {
        if (event.sourceEvent?.internal) {
            return;
        }
        const viewport = transformToViewport(event.transform);
        // we need to remember it here, because it's always 0 in the "zoom" event
        zoomPanValues.mouseButton = event.sourceEvent?.button || 0;
        zoomPanValues.isZoomingOrPanning = true;
        zoomPanValues.prevViewport = viewport;
        if (event.sourceEvent?.type === 'mousedown') {
            onDraggingChange(true);
        }
        if (onPanZoomStart) {
            onPanZoomStart?.(event.sourceEvent, viewport);
        }
    };
}
function createPanZoomHandler({ zoomPanValues, panOnDrag, onPaneContextMenu, onTransformChange, onPanZoom, }) {
    return (event) => {
        zoomPanValues.usedRightMouseButton = !!(onPaneContextMenu && isRightClickPan(panOnDrag, zoomPanValues.mouseButton ?? 0));
        if (!event.sourceEvent?.sync) {
            onTransformChange([event.transform.x, event.transform.y, event.transform.k]);
        }
        if (onPanZoom && !event.sourceEvent?.internal) {
            onPanZoom?.(event.sourceEvent, transformToViewport(event.transform));
        }
    };
}
function createPanZoomEndHandler({ zoomPanValues, panOnDrag, panOnScroll, onDraggingChange, onPanZoomEnd, onPaneContextMenu, }) {
    return (event) => {
        if (event.sourceEvent?.internal) {
            return;
        }
        zoomPanValues.isZoomingOrPanning = false;
        if (onPaneContextMenu &&
            isRightClickPan(panOnDrag, zoomPanValues.mouseButton ?? 0) &&
            !zoomPanValues.usedRightMouseButton &&
            event.sourceEvent) {
            onPaneContextMenu(event.sourceEvent);
        }
        zoomPanValues.usedRightMouseButton = false;
        onDraggingChange(false);
        if (onPanZoomEnd) {
            const viewport = transformToViewport(event.transform);
            zoomPanValues.prevViewport = viewport;
            clearTimeout(zoomPanValues.timerId);
            zoomPanValues.timerId = setTimeout(() => {
                onPanZoomEnd?.(event.sourceEvent, viewport);
            }, 
            // we need a setTimeout for panOnScroll to suppress multiple end events fired during scroll
            panOnScroll ? 150 : 0);
        }
    };
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function createFilter({ panActivationKeyPressed, zoomActivationKeyPressed, zoomOnScroll, zoomOnPinch, panOnDrag, panOnScroll, zoomOnDoubleClick, userSelectionActive, noWheelClassName, noPanClassName, lib, connectionInProgress, }) {
    return (event) => {
        const zoomScroll = zoomActivationKeyPressed || zoomOnScroll;
        const pinchZoom = zoomOnPinch && event.ctrlKey;
        const isWheelEvent = event.type === 'wheel';
        if (event.button === 1 &&
            event.type === 'mousedown' &&
            (isWrappedWithClass(event, `${lib}-flow__node`) ||
                isWrappedWithClass(event, `${lib}-flow__edge`) ||
                isWrappedWithClass(event, `${lib}-flow__selection`) ||
                isWrappedWithClass(event, `${lib}-flow__nodesselection`))) {
            return true;
        }
        // if all interactions are disabled, we prevent all zoom events
        if (!panOnDrag && !zoomScroll && !panOnScroll && !zoomOnDoubleClick && !zoomOnPinch) {
            return false;
        }
        // during a selection we prevent all other interactions
        if (userSelectionActive) {
            return false;
        }
        // we want to disable pinch-zooming while making a connection
        if (connectionInProgress && !isWheelEvent) {
            return false;
        }
        // if the target element is inside an element with the nowheel class, we prevent zooming
        if (isWrappedWithClass(event, noWheelClassName) && isWheelEvent) {
            return false;
        }
        // if the target element is inside an element with the nopan class, we prevent panning
        if (isWrappedWithClass(event, noPanClassName) &&
            (!isWheelEvent || (panOnScroll && isWheelEvent && !zoomActivationKeyPressed))) {
            return false;
        }
        if (!zoomOnPinch && event.ctrlKey && isWheelEvent) {
            return false;
        }
        if (!zoomOnPinch && event.type === 'touchstart' && event.touches?.length > 1) {
            event.preventDefault(); // if you manage to start with 2 touches, we prevent native zoom
            return false;
        }
        // when there is no scroll handling enabled, we prevent all wheel events
        if (!zoomScroll && !panOnScroll && !pinchZoom && isWheelEvent) {
            return false;
        }
        // if the pane is not movable, we prevent dragging it with mousestart or touchstart
        if (!panOnDrag && (event.type === 'mousedown' || event.type === 'touchstart')) {
            return false;
        }
        // if the pane is only movable using allowed clicks
        if (Array.isArray(panOnDrag) && !panOnDrag.includes(event.button) && event.type === 'mousedown') {
            return false;
        }
        // We only allow right clicks if pan on drag is set to right click
        const buttonAllowed = (Array.isArray(panOnDrag) && panOnDrag.includes(event.button)) || !event.button || event.button <= 1;
        // d3-zoom rejects Ctrl-modified mouse drags by default because Ctrl+wheel is
        // commonly used for pinch zooming. Allow the drag when Control is the
        // configured pan activation key, while retaining the wheel safeguard.
        return (!event.ctrlKey || isWheelEvent || panActivationKeyPressed) && buttonAllowed;
    };
}

function XYPanZoom({ domNode, minZoom, maxZoom, translateExtent, viewport, onPanZoom, onPanZoomStart, onPanZoomEnd, onDraggingChange, }) {
    const zoomPanValues = {
        isZoomingOrPanning: false,
        usedRightMouseButton: false,
        prevViewport: { },
        mouseButton: 0,
        timerId: undefined,
        panScrollTimeout: undefined,
        isPanScrolling: false,
    };
    const bbox = domNode.getBoundingClientRect();
    /*
     * Cache the pane extent and refresh it from a ResizeObserver. Otherwise d3-zoom falls back to its
     * defaultExtent, which reads clientWidth/clientHeight and forces a synchronous layout while panning
     * and pinching. The observer stays connected while zooming is paused during a user selection, so the
     * cache stays fresh, and is disconnected in destroy().
     */
    let cachedExtent = [
        [0, 0],
        [bbox.width, bbox.height],
    ];
    const extentResizeObserver = typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver((entries) => {
            const entry = entries[0];
            // test mocks may call back without contentRect
            if (entry?.contentRect) {
                cachedExtent = [
                    [0, 0],
                    [entry.contentRect.width, entry.contentRect.height],
                ];
            }
        })
        : null;
    extentResizeObserver?.observe(domNode);
    const d3ZoomInstance = zoom()
        .extent(() => cachedExtent)
        .scaleExtent([minZoom, maxZoom])
        .translateExtent(translateExtent);
    const d3Selection = select(domNode).call(d3ZoomInstance);
    setViewportConstrained({
        x: viewport.x,
        y: viewport.y,
        zoom: clamp(viewport.zoom, minZoom, maxZoom),
    }, [
        [0, 0],
        [bbox.width, bbox.height],
    ], translateExtent);
    const d3ZoomHandler = d3Selection.on('wheel.zoom');
    const d3DblClickZoomHandler = d3Selection.on('dblclick.zoom');
    d3ZoomInstance.wheelDelta(wheelDelta);
    async function setTransform(transform, options) {
        if (d3Selection) {
            return new Promise((resolve) => {
                d3ZoomInstance?.interpolate(options?.interpolate === 'linear' ? value : zoom$1).transform(getD3Transition(d3Selection, options?.duration, options?.ease, () => resolve(true)), transform);
            });
        }
        return false;
    }
    // public functions
    function update({ noWheelClassName, noPanClassName, onPaneContextMenu, userSelectionActive, panOnScroll, panOnDrag, panOnScrollMode, panOnScrollSpeed, preventScrolling, zoomOnPinch, zoomOnScroll, zoomOnDoubleClick, panActivationKeyPressed = false, zoomActivationKeyPressed, lib, onTransformChange, connectionInProgress, paneClickDistance, selectionOnDrag, }) {
        if (userSelectionActive && !zoomPanValues.isZoomingOrPanning) {
            // pause zooming during a user selection
            d3ZoomInstance.on('zoom', null);
        }
        const isPanOnScroll = panOnScroll && !zoomActivationKeyPressed && !userSelectionActive;
        d3ZoomInstance.clickDistance(selectionOnDrag ? Infinity : !isNumeric(paneClickDistance) || paneClickDistance < 0 ? 0 : paneClickDistance);
        const wheelHandler = isPanOnScroll
            ? createPanOnScrollHandler({
                zoomPanValues,
                noWheelClassName,
                d3Selection,
                d3Zoom: d3ZoomInstance,
                panOnScrollMode,
                panOnScrollSpeed,
                zoomOnPinch,
                onPanZoomStart,
                onPanZoom,
                onPanZoomEnd,
            })
            : createZoomOnScrollHandler({
                noWheelClassName,
                preventScrolling,
                d3ZoomHandler,
            });
        d3Selection.on('wheel.zoom', wheelHandler, { passive: false });
        // pan zoom start
        const startHandler = createPanZoomStartHandler({
            zoomPanValues,
            onDraggingChange,
            onPanZoomStart,
        });
        d3ZoomInstance.on('start', startHandler);
        // pan zoom
        const panZoomHandler = createPanZoomHandler({
            zoomPanValues,
            panOnDrag,
            onPaneContextMenu: !!onPaneContextMenu,
            onPanZoom,
            onTransformChange,
        });
        d3ZoomInstance.on('zoom', panZoomHandler);
        // pan zoom end
        const panZoomEndHandler = createPanZoomEndHandler({
            zoomPanValues,
            panOnDrag,
            panOnScroll,
            onPaneContextMenu,
            onPanZoomEnd,
            onDraggingChange,
        });
        d3ZoomInstance.on('end', panZoomEndHandler);
        const filter = createFilter({
            panActivationKeyPressed,
            zoomActivationKeyPressed,
            panOnDrag,
            zoomOnScroll,
            panOnScroll,
            zoomOnDoubleClick,
            zoomOnPinch,
            userSelectionActive,
            noPanClassName,
            noWheelClassName,
            lib,
            connectionInProgress,
        });
        d3ZoomInstance.filter(filter);
        /*
         * We cannot add zoomOnDoubleClick to the filter above because
         * double tapping on touch screens circumvents the filter and
         * dblclick.zoom is fired on the selection directly
         */
        if (zoomOnDoubleClick) {
            d3Selection.on('dblclick.zoom', d3DblClickZoomHandler);
        }
        else {
            d3Selection.on('dblclick.zoom', null);
        }
    }
    function destroy() {
        d3ZoomInstance.on('zoom', null);
        extentResizeObserver?.disconnect();
    }
    async function setViewportConstrained(viewport, extent, translateExtent) {
        const nextTransform = viewportToTransform(viewport);
        const contrainedTransform = d3ZoomInstance?.constrain()(nextTransform, extent, translateExtent);
        if (contrainedTransform) {
            await setTransform(contrainedTransform);
        }
        return contrainedTransform;
    }
    async function setViewport(viewport, options) {
        const nextTransform = viewportToTransform(viewport);
        await setTransform(nextTransform, options);
        return nextTransform;
    }
    function syncViewport(viewport) {
        if (d3Selection) {
            const nextTransform = viewportToTransform(viewport);
            const currentTransform = d3Selection.property('__zoom');
            if (currentTransform.k !== viewport.zoom ||
                currentTransform.x !== viewport.x ||
                currentTransform.y !== viewport.y) {
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-ignore
                d3ZoomInstance?.transform(d3Selection, nextTransform, null, { sync: true });
            }
        }
    }
    function getViewport() {
        const transform$1 = d3Selection ? transform(d3Selection.node()) : { x: 0, y: 0, k: 1 };
        return { x: transform$1.x, y: transform$1.y, zoom: transform$1.k };
    }
    async function scaleTo(zoom, options) {
        if (d3Selection) {
            return new Promise((resolve) => {
                d3ZoomInstance?.interpolate(options?.interpolate === 'linear' ? value : zoom$1).scaleTo(getD3Transition(d3Selection, options?.duration, options?.ease, () => resolve(true)), zoom);
            });
        }
        return false;
    }
    async function scaleBy(factor, options) {
        if (d3Selection) {
            return new Promise((resolve) => {
                d3ZoomInstance?.interpolate(options?.interpolate === 'linear' ? value : zoom$1).scaleBy(getD3Transition(d3Selection, options?.duration, options?.ease, () => resolve(true)), factor);
            });
        }
        return false;
    }
    function setScaleExtent(scaleExtent) {
        d3ZoomInstance?.scaleExtent(scaleExtent);
    }
    function setTranslateExtent(translateExtent) {
        d3ZoomInstance?.translateExtent(translateExtent);
    }
    function setClickDistance(distance) {
        const validDistance = !isNumeric(distance) || distance < 0 ? 0 : distance;
        d3ZoomInstance?.clickDistance(validDistance);
    }
    return {
        update,
        destroy,
        setViewport,
        setViewportConstrained,
        getViewport,
        scaleTo,
        scaleBy,
        setScaleExtent,
        setTranslateExtent,
        syncViewport,
        setClickDistance,
    };
}

/**
 * Used to determine the variant of the resize control
 *
 * @public
 */
var ResizeControlVariant;
(function (ResizeControlVariant) {
    ResizeControlVariant["Line"] = "line";
    ResizeControlVariant["Handle"] = "handle";
})(ResizeControlVariant || (ResizeControlVariant = {}));

/**
 * Get all connecting edges for a given set of nodes
 * @param width - new width of the node
 * @param prevWidth - previous width of the node
 * @param height - new height of the node
 * @param prevHeight - previous height of the node
 * @param affectsX - whether to invert the resize direction for the x axis
 * @param affectsY - whether to invert the resize direction for the y axis
 * @returns array of two numbers representing the direction of the resize for each axis, 0 = no change, 1 = increase, -1 = decrease
 */
function getResizeDirection({ width, prevWidth, height, prevHeight, affectsX, affectsY, }) {
    const deltaWidth = width - prevWidth;
    const deltaHeight = height - prevHeight;
    const direction = [deltaWidth > 0 ? 1 : deltaWidth < 0 ? -1 : 0, deltaHeight > 0 ? 1 : deltaHeight < 0 ? -1 : 0];
    if (deltaWidth && affectsX) {
        direction[0] = direction[0] * -1;
    }
    if (deltaHeight && affectsY) {
        direction[1] = direction[1] * -1;
    }
    return direction;
}
/**
 * Parses the control position that is being dragged to dimensions that are being resized
 * @param controlPosition - position of the control that is being dragged
 * @returns isHorizontal, isVertical, affectsX, affectsY,
 */
function getControlDirection(controlPosition) {
    const isHorizontal = controlPosition.includes('right') || controlPosition.includes('left');
    const isVertical = controlPosition.includes('bottom') || controlPosition.includes('top');
    const affectsX = controlPosition.includes('left');
    const affectsY = controlPosition.includes('top');
    return {
        isHorizontal,
        isVertical,
        affectsX,
        affectsY,
    };
}
function getLowerExtentClamp(lowerExtent, lowerBound) {
    return Math.max(0, lowerBound - lowerExtent);
}
function getUpperExtentClamp(upperExtent, upperBound) {
    return Math.max(0, upperExtent - upperBound);
}
function getSizeClamp(size, minSize, maxSize) {
    return Math.max(0, minSize - size, size - maxSize);
}
function xor(a, b) {
    return a ? !b : b;
}
/**
 * Calculates new width & height and x & y of node after resize based on pointer position
 * @description - Buckle up, this is a chunky one... If you want to determine the new dimensions of a node after a resize,
 * you have to account for all possible restrictions: min/max width/height of the node, the maximum extent the node is allowed
 * to move in (in this case: resize into) determined by the parent node, the minimal extent determined by child nodes
 * with expandParent or extent: 'parent' set and oh yeah, these things also have to work with keepAspectRatio!
 * The way this is done is by determining how much each of these restricting actually restricts the resize and then applying the
 * strongest restriction. Because the resize affects x, y and width, height and width, height of a opposing side with keepAspectRatio,
 * the resize amount is always kept in distX & distY amount (the distance in mouse movement)
 * Instead of clamping each value, we first calculate the biggest 'clamp' (for the lack of a better name) and then apply it to all values.
 * To complicate things nodeOrigin has to be taken into account as well. This is done by offsetting the nodes as if their origin is [0, 0],
 * then calculating the restrictions as usual
 * @param startValues - starting values of resize
 * @param controlDirection - dimensions affected by the resize
 * @param pointerPosition - the current pointer position corrected for snapping
 * @param boundaries - minimum and maximum dimensions of the node
 * @param keepAspectRatio - prevent changes of asprect ratio
 * @returns x, y, width and height of the node after resize
 */
function getDimensionsAfterResize(startValues, controlDirection, pointerPosition, boundaries, keepAspectRatio, nodeOrigin, extent, childExtent) {
    let { affectsX, affectsY } = controlDirection;
    const { isHorizontal, isVertical } = controlDirection;
    const isDiagonal = isHorizontal && isVertical;
    const { xSnapped, ySnapped } = pointerPosition;
    const { minWidth, maxWidth, minHeight, maxHeight } = boundaries;
    const { x: startX, y: startY, width: startWidth, height: startHeight, aspectRatio } = startValues;
    let distX = Math.floor(isHorizontal ? xSnapped - startValues.pointerX : 0);
    let distY = Math.floor(isVertical ? ySnapped - startValues.pointerY : 0);
    const newWidth = startWidth + (affectsX ? -distX : distX);
    const newHeight = startHeight + (affectsY ? -distY : distY);
    const originOffsetX = -nodeOrigin[0] * startWidth;
    const originOffsetY = -nodeOrigin[1] * startHeight;
    // Check if maxWidth, minWWidth, maxHeight, minHeight are restricting the resize
    let clampX = getSizeClamp(newWidth, minWidth, maxWidth);
    let clampY = getSizeClamp(newHeight, minHeight, maxHeight);
    // Check if extent is restricting the resize
    if (extent) {
        let xExtentClamp = 0;
        let yExtentClamp = 0;
        if (affectsX && distX < 0) {
            xExtentClamp = getLowerExtentClamp(startX + distX + originOffsetX, extent[0][0]);
        }
        else if (!affectsX && distX > 0) {
            xExtentClamp = getUpperExtentClamp(startX + newWidth + originOffsetX, extent[1][0]);
        }
        if (affectsY && distY < 0) {
            yExtentClamp = getLowerExtentClamp(startY + distY + originOffsetY, extent[0][1]);
        }
        else if (!affectsY && distY > 0) {
            yExtentClamp = getUpperExtentClamp(startY + newHeight + originOffsetY, extent[1][1]);
        }
        clampX = Math.max(clampX, xExtentClamp);
        clampY = Math.max(clampY, yExtentClamp);
    }
    // Check if the child extent is restricting the resize
    if (childExtent) {
        let xExtentClamp = 0;
        let yExtentClamp = 0;
        if (affectsX && distX > 0) {
            xExtentClamp = getUpperExtentClamp(startX + distX, childExtent[0][0]);
        }
        else if (!affectsX && distX < 0) {
            xExtentClamp = getLowerExtentClamp(startX + newWidth, childExtent[1][0]);
        }
        if (affectsY && distY > 0) {
            yExtentClamp = getUpperExtentClamp(startY + distY, childExtent[0][1]);
        }
        else if (!affectsY && distY < 0) {
            yExtentClamp = getLowerExtentClamp(startY + newHeight, childExtent[1][1]);
        }
        clampX = Math.max(clampX, xExtentClamp);
        clampY = Math.max(clampY, yExtentClamp);
    }
    // Check if the aspect ratio resizing of the other side is restricting the resize
    if (keepAspectRatio) {
        if (isHorizontal) {
            // Check if the max dimensions might be restricting the resize
            const aspectHeightClamp = getSizeClamp(newWidth / aspectRatio, minHeight, maxHeight) * aspectRatio;
            clampX = Math.max(clampX, aspectHeightClamp);
            // Check if the extent is restricting the resize
            if (extent) {
                let aspectExtentClamp = 0;
                if ((!affectsX && !affectsY) || (affectsX && !affectsY && isDiagonal)) {
                    aspectExtentClamp =
                        getUpperExtentClamp(startY + originOffsetY + newWidth / aspectRatio, extent[1][1]) * aspectRatio;
                }
                else {
                    aspectExtentClamp =
                        getLowerExtentClamp(startY + originOffsetY + (affectsX ? distX : -distX) / aspectRatio, extent[0][1]) *
                            aspectRatio;
                }
                clampX = Math.max(clampX, aspectExtentClamp);
            }
            // Check if the child extent is restricting the resize
            if (childExtent) {
                let aspectExtentClamp = 0;
                if ((!affectsX && !affectsY) || (affectsX && !affectsY && isDiagonal)) {
                    aspectExtentClamp = getLowerExtentClamp(startY + newWidth / aspectRatio, childExtent[1][1]) * aspectRatio;
                }
                else {
                    aspectExtentClamp =
                        getUpperExtentClamp(startY + (affectsX ? distX : -distX) / aspectRatio, childExtent[0][1]) * aspectRatio;
                }
                clampX = Math.max(clampX, aspectExtentClamp);
            }
        }
        // Do the same thing for vertical resizing
        if (isVertical) {
            const aspectWidthClamp = getSizeClamp(newHeight * aspectRatio, minWidth, maxWidth) / aspectRatio;
            clampY = Math.max(clampY, aspectWidthClamp);
            if (extent) {
                let aspectExtentClamp = 0;
                if ((!affectsX && !affectsY) || (affectsY && !affectsX && isDiagonal)) {
                    aspectExtentClamp =
                        getUpperExtentClamp(startX + newHeight * aspectRatio + originOffsetX, extent[1][0]) / aspectRatio;
                }
                else {
                    aspectExtentClamp =
                        getLowerExtentClamp(startX + (affectsY ? distY : -distY) * aspectRatio + originOffsetX, extent[0][0]) /
                            aspectRatio;
                }
                clampY = Math.max(clampY, aspectExtentClamp);
            }
            if (childExtent) {
                let aspectExtentClamp = 0;
                if ((!affectsX && !affectsY) || (affectsY && !affectsX && isDiagonal)) {
                    aspectExtentClamp = getLowerExtentClamp(startX + newHeight * aspectRatio, childExtent[1][0]) / aspectRatio;
                }
                else {
                    aspectExtentClamp =
                        getUpperExtentClamp(startX + (affectsY ? distY : -distY) * aspectRatio, childExtent[0][0]) / aspectRatio;
                }
                clampY = Math.max(clampY, aspectExtentClamp);
            }
        }
    }
    distY = distY + (distY < 0 ? clampY : -clampY);
    distX = distX + (distX < 0 ? clampX : -clampX);
    if (keepAspectRatio) {
        if (isDiagonal) {
            if (newWidth > newHeight * aspectRatio) {
                distY = (xor(affectsX, affectsY) ? -distX : distX) / aspectRatio;
            }
            else {
                distX = (xor(affectsX, affectsY) ? -distY : distY) * aspectRatio;
            }
        }
        else {
            if (isHorizontal) {
                distY = distX / aspectRatio;
                affectsY = affectsX;
            }
            else {
                distX = distY * aspectRatio;
                affectsX = affectsY;
            }
        }
    }
    const x = affectsX ? startX + distX : startX;
    const y = affectsY ? startY + distY : startY;
    return {
        width: startWidth + (affectsX ? -distX : distX),
        height: startHeight + (affectsY ? -distY : distY),
        x: nodeOrigin[0] * distX * (!affectsX ? 1 : -1) + x,
        y: nodeOrigin[1] * distY * (!affectsY ? 1 : -1) + y,
    };
}

const initPrevValues$1 = { width: 0, height: 0, x: 0, y: 0 };
const initStartValues = {
    ...initPrevValues$1,
    pointerX: 0,
    pointerY: 0,
    aspectRatio: 1,
};
function nodeToChildExtent(child, parent, nodeOrigin) {
    const x = parent.position.x + child.position.x;
    const y = parent.position.y + child.position.y;
    const width = child.measured.width ?? 0;
    const height = child.measured.height ?? 0;
    const originOffsetX = nodeOrigin[0] * width;
    const originOffsetY = nodeOrigin[1] * height;
    return [
        [x - originOffsetX, y - originOffsetY],
        [x + width - originOffsetX, y + height - originOffsetY],
    ];
}
function XYResizer({ domNode, nodeId, getStoreItems, onChange, onEnd }) {
    const selection = select(domNode);
    let params = {
        controlDirection: getControlDirection('bottom-right'),
        boundaries: {
            minWidth: 0,
            minHeight: 0,
            maxWidth: Number.MAX_VALUE,
            maxHeight: Number.MAX_VALUE,
        },
        resizeDirection: undefined,
        keepAspectRatio: false,
    };
    function update({ controlPosition, boundaries, keepAspectRatio, resizeDirection, onResizeStart, onResize, onResizeEnd, shouldResize, }) {
        let prevValues = { ...initPrevValues$1 };
        let startValues = { ...initStartValues };
        params = {
            boundaries,
            resizeDirection,
            keepAspectRatio,
            controlDirection: getControlDirection(controlPosition),
        };
        let node = undefined;
        let containerBounds = null;
        let childNodes = [];
        let parentNode = undefined; // Needed to fix expandParent
        let nodeExtent = undefined;
        let childExtent = undefined;
        const dragHandler = drag()
            .on('start', (event) => {
            const { nodeLookup, transform, snapGrid, snapToGrid, nodeOrigin, paneDomNode } = getStoreItems();
            node = nodeLookup.get(nodeId);
            if (!node) {
                return;
            }
            containerBounds = paneDomNode?.getBoundingClientRect() ?? null;
            const { xSnapped, ySnapped } = getPointerPosition(event.sourceEvent, {
                transform,
                snapGrid,
                snapToGrid,
                containerBounds,
            });
            prevValues = {
                width: node.measured.width ?? 0,
                height: node.measured.height ?? 0,
                x: node.position.x ?? 0,
                y: node.position.y ?? 0,
            };
            startValues = {
                ...prevValues,
                pointerX: xSnapped,
                pointerY: ySnapped,
                aspectRatio: prevValues.width / prevValues.height,
            };
            parentNode = undefined;
            nodeExtent = isCoordinateExtent(node.extent) ? node.extent : undefined;
            if (node.parentId && (node.extent === 'parent' || node.expandParent)) {
                parentNode = nodeLookup.get(node.parentId);
            }
            if (parentNode && node.extent === 'parent') {
                nodeExtent = [
                    [0, 0],
                    [parentNode.measured.width, parentNode.measured.height],
                ];
            }
            /*
             * Collect all child nodes to correct their relative positions when top/left changes
             * Determine largest minimal extent the parent node is allowed to resize to
             */
            childNodes = [];
            childExtent = undefined;
            for (const [childId, child] of nodeLookup) {
                if (child.parentId === nodeId) {
                    childNodes.push({
                        id: childId,
                        position: { ...child.position },
                        extent: child.extent,
                    });
                    if (child.extent === 'parent' || child.expandParent) {
                        const extent = nodeToChildExtent(child, node, child.origin ?? nodeOrigin);
                        if (childExtent) {
                            childExtent = [
                                [Math.min(extent[0][0], childExtent[0][0]), Math.min(extent[0][1], childExtent[0][1])],
                                [Math.max(extent[1][0], childExtent[1][0]), Math.max(extent[1][1], childExtent[1][1])],
                            ];
                        }
                        else {
                            childExtent = extent;
                        }
                    }
                }
            }
            onResizeStart?.(event, { ...prevValues });
        })
            .on('drag', (event) => {
            const { transform, snapGrid, snapToGrid, nodeOrigin: storeNodeOrigin } = getStoreItems();
            const pointerPosition = getPointerPosition(event.sourceEvent, {
                transform,
                snapGrid,
                snapToGrid,
                containerBounds,
            });
            const childChanges = [];
            if (!node) {
                return;
            }
            const { x: prevX, y: prevY, width: prevWidth, height: prevHeight } = prevValues;
            const change = {};
            const nodeOrigin = node.origin ?? storeNodeOrigin;
            const { width, height, x, y } = getDimensionsAfterResize(startValues, params.controlDirection, pointerPosition, params.boundaries, params.keepAspectRatio, nodeOrigin, nodeExtent, childExtent);
            const isWidthChange = width !== prevWidth;
            const isHeightChange = height !== prevHeight;
            const isXPosChange = x !== prevX && isWidthChange;
            const isYPosChange = y !== prevY && isHeightChange;
            if (!isXPosChange && !isYPosChange && !isWidthChange && !isHeightChange) {
                return;
            }
            const lastValid = {
                prevValues: { ...prevValues },
                startX: startValues.x,
                startY: startValues.y,
                childNodes: childNodes.map((child) => ({
                    ...child,
                    position: { ...child.position },
                })),
            };
            if (isXPosChange || isYPosChange || nodeOrigin[0] === 1 || nodeOrigin[1] === 1) {
                change.x = isXPosChange ? x : prevValues.x;
                change.y = isYPosChange ? y : prevValues.y;
                prevValues.x = change.x;
                prevValues.y = change.y;
                /*
                 * when top/left changes, correct the relative positions of child nodes
                 * so that they stay in the same position
                 */
                if (childNodes.length > 0) {
                    const xChange = x - prevX;
                    const yChange = y - prevY;
                    for (const childNode of childNodes) {
                        childNode.position = {
                            x: childNode.position.x - xChange + nodeOrigin[0] * (width - prevWidth),
                            y: childNode.position.y - yChange + nodeOrigin[1] * (height - prevHeight),
                        };
                        childChanges.push(childNode);
                    }
                }
            }
            if (isWidthChange || isHeightChange) {
                change.width =
                    isWidthChange && (!params.resizeDirection || params.resizeDirection === 'horizontal')
                        ? width
                        : prevValues.width;
                change.height =
                    isHeightChange && (!params.resizeDirection || params.resizeDirection === 'vertical')
                        ? height
                        : prevValues.height;
                prevValues.width = change.width;
                prevValues.height = change.height;
            }
            // Fix expandParent when resizing from top/left
            if (parentNode && node.expandParent) {
                const xLimit = nodeOrigin[0] * (change.width ?? 0);
                if (change.x && change.x < xLimit) {
                    prevValues.x = xLimit;
                    startValues.x = startValues.x - (change.x - xLimit);
                }
                const yLimit = nodeOrigin[1] * (change.height ?? 0);
                if (change.y && change.y < yLimit) {
                    prevValues.y = yLimit;
                    startValues.y = startValues.y - (change.y - yLimit);
                }
            }
            const direction = getResizeDirection({
                width: prevValues.width,
                prevWidth,
                height: prevValues.height,
                prevHeight,
                affectsX: params.controlDirection.affectsX,
                affectsY: params.controlDirection.affectsY,
            });
            const nextValues = { ...prevValues, direction };
            const callResize = shouldResize?.(event, nextValues);
            if (callResize === false) {
                prevValues = lastValid.prevValues;
                startValues.x = lastValid.startX;
                startValues.y = lastValid.startY;
                childNodes.forEach((child, i) => {
                    child.position = lastValid.childNodes[i].position;
                });
                return;
            }
            onResize?.(event, nextValues);
            onChange(change, childChanges);
        })
            .on('end', (event) => {
            onResizeEnd?.(event, { ...prevValues });
            onEnd?.({ ...prevValues });
        });
        selection.call(dragHandler);
    }
    function destroy() {
        selection.on('.drag', null);
    }
    return {
        update,
        destroy,
    };
}

function getDefaultExportFromCjs (x) {
	return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
}

var withSelector = {exports: {}};

var withSelector_production = {};

var shim = {exports: {}};

var useSyncExternalStoreShim_production = {};

/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

var hasRequiredUseSyncExternalStoreShim_production;

function requireUseSyncExternalStoreShim_production () {
	if (hasRequiredUseSyncExternalStoreShim_production) return useSyncExternalStoreShim_production;
	hasRequiredUseSyncExternalStoreShim_production = 1;
	var React = React__default;
	function is(x, y) {
	  return (x === y && (0 !== x || 1 / x === 1 / y)) || (x !== x && y !== y);
	}
	var objectIs = "function" === typeof Object.is ? Object.is : is,
	  useState = React.useState,
	  useEffect = React.useEffect,
	  useLayoutEffect = React.useLayoutEffect,
	  useDebugValue = React.useDebugValue;
	function useSyncExternalStore$2(subscribe, getSnapshot) {
	  var value = getSnapshot(),
	    _useState = useState({ inst: { value: value, getSnapshot: getSnapshot } }),
	    inst = _useState[0].inst,
	    forceUpdate = _useState[1];
	  useLayoutEffect(
	    function () {
	      inst.value = value;
	      inst.getSnapshot = getSnapshot;
	      checkIfSnapshotChanged(inst) && forceUpdate({ inst: inst });
	    },
	    [subscribe, value, getSnapshot]
	  );
	  useEffect(
	    function () {
	      checkIfSnapshotChanged(inst) && forceUpdate({ inst: inst });
	      return subscribe(function () {
	        checkIfSnapshotChanged(inst) && forceUpdate({ inst: inst });
	      });
	    },
	    [subscribe]
	  );
	  useDebugValue(value);
	  return value;
	}
	function checkIfSnapshotChanged(inst) {
	  var latestGetSnapshot = inst.getSnapshot;
	  inst = inst.value;
	  try {
	    var nextValue = latestGetSnapshot();
	    return !objectIs(inst, nextValue);
	  } catch (error) {
	    return true;
	  }
	}
	function useSyncExternalStore$1(subscribe, getSnapshot) {
	  return getSnapshot();
	}
	var shim =
	  "undefined" === typeof window ||
	  "undefined" === typeof window.document ||
	  "undefined" === typeof window.document.createElement
	    ? useSyncExternalStore$1
	    : useSyncExternalStore$2;
	useSyncExternalStoreShim_production.useSyncExternalStore =
	  void 0 !== React.useSyncExternalStore ? React.useSyncExternalStore : shim;
	return useSyncExternalStoreShim_production;
}

var hasRequiredShim;

function requireShim () {
	if (hasRequiredShim) return shim.exports;
	hasRequiredShim = 1;

	{
	  shim.exports = requireUseSyncExternalStoreShim_production();
	}
	return shim.exports;
}

/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

var hasRequiredWithSelector_production;

function requireWithSelector_production () {
	if (hasRequiredWithSelector_production) return withSelector_production;
	hasRequiredWithSelector_production = 1;
	var React = React__default,
	  shim = requireShim();
	function is(x, y) {
	  return (x === y && (0 !== x || 1 / x === 1 / y)) || (x !== x && y !== y);
	}
	var objectIs = "function" === typeof Object.is ? Object.is : is,
	  useSyncExternalStore = shim.useSyncExternalStore,
	  useRef = React.useRef,
	  useEffect = React.useEffect,
	  useMemo = React.useMemo,
	  useDebugValue = React.useDebugValue;
	withSelector_production.useSyncExternalStoreWithSelector = function (
	  subscribe,
	  getSnapshot,
	  getServerSnapshot,
	  selector,
	  isEqual
	) {
	  var instRef = useRef(null);
	  if (null === instRef.current) {
	    var inst = { hasValue: false, value: null };
	    instRef.current = inst;
	  } else inst = instRef.current;
	  instRef = useMemo(
	    function () {
	      function memoizedSelector(nextSnapshot) {
	        if (!hasMemo) {
	          hasMemo = true;
	          memoizedSnapshot = nextSnapshot;
	          nextSnapshot = selector(nextSnapshot);
	          if (void 0 !== isEqual && inst.hasValue) {
	            var currentSelection = inst.value;
	            if (isEqual(currentSelection, nextSnapshot))
	              return (memoizedSelection = currentSelection);
	          }
	          return (memoizedSelection = nextSnapshot);
	        }
	        currentSelection = memoizedSelection;
	        if (objectIs(memoizedSnapshot, nextSnapshot)) return currentSelection;
	        var nextSelection = selector(nextSnapshot);
	        if (void 0 !== isEqual && isEqual(currentSelection, nextSelection))
	          return (memoizedSnapshot = nextSnapshot), currentSelection;
	        memoizedSnapshot = nextSnapshot;
	        return (memoizedSelection = nextSelection);
	      }
	      var hasMemo = false,
	        memoizedSnapshot,
	        memoizedSelection,
	        maybeGetServerSnapshot =
	          void 0 === getServerSnapshot ? null : getServerSnapshot;
	      return [
	        function () {
	          return memoizedSelector(getSnapshot());
	        },
	        null === maybeGetServerSnapshot
	          ? void 0
	          : function () {
	              return memoizedSelector(maybeGetServerSnapshot());
	            }
	      ];
	    },
	    [getSnapshot, getServerSnapshot, selector, isEqual]
	  );
	  var value = useSyncExternalStore(subscribe, instRef[0], instRef[1]);
	  useEffect(
	    function () {
	      inst.hasValue = true;
	      inst.value = value;
	    },
	    [value]
	  );
	  useDebugValue(value);
	  return value;
	};
	return withSelector_production;
}

var hasRequiredWithSelector;

function requireWithSelector () {
	if (hasRequiredWithSelector) return withSelector.exports;
	hasRequiredWithSelector = 1;

	{
	  withSelector.exports = requireWithSelector_production();
	}
	return withSelector.exports;
}

var withSelectorExports = requireWithSelector();
var useSyncExternalStoreExports = /*@__PURE__*/getDefaultExportFromCjs(withSelectorExports);

const createStoreImpl = (createState) => {
  let state;
  const listeners = /* @__PURE__ */ new Set();
  const setState = (partial, replace) => {
    const nextState = typeof partial === "function" ? partial(state) : partial;
    if (!Object.is(nextState, state)) {
      const previousState = state;
      state = (replace != null ? replace : typeof nextState !== "object" || nextState === null) ? nextState : Object.assign({}, state, nextState);
      listeners.forEach((listener) => listener(state, previousState));
    }
  };
  const getState = () => state;
  const getInitialState = () => initialState;
  const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };
  const destroy = () => {
    if (({} ? "production" : void 0) !== "production") {
      console.warn(
        "[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."
      );
    }
    listeners.clear();
  };
  const api = { setState, getState, getInitialState, subscribe, destroy };
  const initialState = state = createState(setState, getState, api);
  return api;
};
const createStore$1 = (createState) => createState ? createStoreImpl(createState) : createStoreImpl;

const { useDebugValue } = React__default;
const { useSyncExternalStoreWithSelector } = useSyncExternalStoreExports;
const identity = (arg) => arg;
function useStoreWithEqualityFn(api, selector = identity, equalityFn) {
  const slice = useSyncExternalStoreWithSelector(
    api.subscribe,
    api.getState,
    api.getServerState || api.getInitialState,
    selector,
    equalityFn
  );
  useDebugValue(slice);
  return slice;
}
const createWithEqualityFnImpl = (createState, defaultEqualityFn) => {
  const api = createStore$1(createState);
  const useBoundStoreWithEqualityFn = (selector, equalityFn = defaultEqualityFn) => useStoreWithEqualityFn(api, selector, equalityFn);
  Object.assign(useBoundStoreWithEqualityFn, api);
  return useBoundStoreWithEqualityFn;
};
const createWithEqualityFn = (createState, defaultEqualityFn) => createState ? createWithEqualityFnImpl(createState, defaultEqualityFn) : createWithEqualityFnImpl;

function shallow$1(objA, objB) {
  if (Object.is(objA, objB)) {
    return true;
  }
  if (typeof objA !== "object" || objA === null || typeof objB !== "object" || objB === null) {
    return false;
  }
  if (objA instanceof Map && objB instanceof Map) {
    if (objA.size !== objB.size) return false;
    for (const [key, value] of objA) {
      if (!Object.is(value, objB.get(key))) {
        return false;
      }
    }
    return true;
  }
  if (objA instanceof Set && objB instanceof Set) {
    if (objA.size !== objB.size) return false;
    for (const value of objA) {
      if (!objB.has(value)) {
        return false;
      }
    }
    return true;
  }
  const keysA = Object.keys(objA);
  if (keysA.length !== Object.keys(objB).length) {
    return false;
  }
  for (const keyA of keysA) {
    if (!Object.prototype.hasOwnProperty.call(objB, keyA) || !Object.is(objA[keyA], objB[keyA])) {
      return false;
    }
  }
  return true;
}

const StoreContext = createContext(null);
const Provider$1 = StoreContext.Provider;

const zustandErrorMessage = errorMessages['error001']('react');
/**
 * This hook can be used to subscribe to internal state changes of the React Flow
 * component. The `useStore` hook is re-exported from the [Zustand](https://github.com/pmndrs/zustand)
 * state management library, so you should check out their docs for more details.
 *
 * @public
 * @param selector - A selector function that returns a slice of the flow's internal state.
 * Extracting or transforming just the state you need is a good practice to avoid unnecessary
 * re-renders.
 * @param equalityFn - A function to compare the previous and next value. This is incredibly useful
 * for preventing unnecessary re-renders. Good sensible defaults are using `Object.is` or importing
 * `zustand/shallow`, but you can be as granular as you like.
 * @returns The selected state slice.
 *
 * @example
 * ```ts
 * const nodes = useStore((state) => state.nodes);
 * ```
 *
 * @remarks This hook should only be used if there is no other way to access the internal
 * state. For many of the common use cases, there are dedicated hooks available
 * such as {@link useReactFlow}, {@link useViewport}, etc.
 */
function useStore(selector, equalityFn) {
    const store = useContext(StoreContext);
    if (store === null) {
        throw new Error(zustandErrorMessage);
    }
    return useStoreWithEqualityFn(store, selector, equalityFn);
}
/**
 * In some cases, you might need to access the store directly. This hook returns the store object which can be used on demand to access the state or dispatch actions.
 *
 * @returns The store object.
 * @example
 * ```ts
 * const store = useStoreApi();
 * ```
 *
 * @remarks This hook should only be used if there is no other way to access the internal
 * state. For many of the common use cases, there are dedicated hooks available
 * such as {@link useReactFlow}, {@link useViewport}, etc.
 */
function useStoreApi() {
    const store = useContext(StoreContext);
    if (store === null) {
        throw new Error(zustandErrorMessage);
    }
    return useMemo(() => ({
        getState: store.getState,
        setState: store.setState,
        subscribe: store.subscribe,
    }), [store]);
}

const style = { display: 'none' };
const ariaLiveStyle = {
    position: 'absolute',
    width: 1,
    height: 1,
    margin: -1,
    border: 0,
    padding: 0,
    overflow: 'hidden',
    clip: 'rect(0px, 0px, 0px, 0px)',
    clipPath: 'inset(100%)',
};
const ARIA_NODE_DESC_KEY = 'react-flow__node-desc';
const ARIA_EDGE_DESC_KEY = 'react-flow__edge-desc';
const ARIA_LIVE_MESSAGE = 'react-flow__aria-live';
const ariaLiveSelector = (s) => s.ariaLiveMessage;
const ariaLabelConfigSelector = (s) => s.ariaLabelConfig;
function AriaLiveMessage({ rfId }) {
    const ariaLiveMessage = useStore(ariaLiveSelector);
    return (jsx("div", { id: `${ARIA_LIVE_MESSAGE}-${rfId}`, "aria-live": "assertive", "aria-atomic": "true", style: ariaLiveStyle, children: ariaLiveMessage }));
}
function A11yDescriptions({ rfId, disableKeyboardA11y }) {
    const ariaLabelConfig = useStore(ariaLabelConfigSelector);
    return (jsxs(Fragment, { children: [jsx("div", { id: `${ARIA_NODE_DESC_KEY}-${rfId}`, style: style, children: disableKeyboardA11y
                    ? ariaLabelConfig['node.a11yDescription.default']
                    : ariaLabelConfig['node.a11yDescription.keyboardDisabled'] }), jsx("div", { id: `${ARIA_EDGE_DESC_KEY}-${rfId}`, style: style, children: ariaLabelConfig['edge.a11yDescription.default'] }), !disableKeyboardA11y && jsx(AriaLiveMessage, { rfId: rfId })] }));
}

/**
 * The `<Panel />` component helps you position content above the viewport.
 * It is used internally by the [`<MiniMap />`](/api-reference/components/minimap)
 * and [`<Controls />`](/api-reference/components/controls) components.
 *
 * @public
 *
 * @example
 * ```jsx
 *import { ReactFlow, Background, Panel } from '@xyflow/react';
 *
 *export default function Flow() {
 *  return (
 *    <ReactFlow nodes={[]} fitView>
 *      <Panel position="top-left">top-left</Panel>
 *      <Panel position="top-center">top-center</Panel>
 *      <Panel position="top-right">top-right</Panel>
 *      <Panel position="bottom-left">bottom-left</Panel>
 *      <Panel position="bottom-center">bottom-center</Panel>
 *      <Panel position="bottom-right">bottom-right</Panel>
 *    </ReactFlow>
 *  );
 *}
 *```
 */
const Panel = forwardRef(({ position = 'top-left', children, className, style, ...rest }, ref) => {
    const positionClasses = `${position}`.split('-');
    return (jsx("div", { className: cc(['react-flow__panel', className, ...positionClasses]), style: style, ref: ref, ...rest, children: children }));
});
Panel.displayName = 'Panel';

const link = `https://reactflow.dev${'?utm_source=attribution' }`;
/**
 * React Flow is independent and entirely funded by its users.
 * If you hide the attribution, please support our work by subscribing to React Flow Pro: https://reactflow.dev/remove-attribution
 */
function Attribution({ proOptions, position = 'bottom-right' }) {
    useEffect(() => {
        {
            return;
        }
    }, []);
    if (proOptions?.hideAttribution) {
        return null;
    }
    return (jsx(Panel, { position: position, className: "react-flow__attribution", "data-message": `Please only hide this attribution when you are subscribed to React Flow Pro: ${link}`, children: jsx("a", { href: link, target: "_blank", rel: "noopener noreferrer", "aria-label": "React Flow attribution", children: "React Flow" }) }));
}

const selector$l = (s) => {
    const selectedNodes = [];
    const selectedEdges = [];
    for (const [, node] of s.nodeLookup) {
        if (node.selected) {
            selectedNodes.push(node.internals.userNode);
        }
    }
    for (const [, edge] of s.edgeLookup) {
        if (edge.selected) {
            selectedEdges.push(edge);
        }
    }
    return { selectedNodes, selectedEdges };
};
const selectId = (obj) => obj.id;
function areEqual$1(a, b) {
    return (shallow$1(a.selectedNodes.map(selectId), b.selectedNodes.map(selectId)) &&
        shallow$1(a.selectedEdges.map(selectId), b.selectedEdges.map(selectId)));
}
function SelectionListenerInner({ onSelectionChange, }) {
    const store = useStoreApi();
    const { selectedNodes, selectedEdges } = useStore(selector$l, areEqual$1);
    useEffect(() => {
        const params = { nodes: selectedNodes, edges: selectedEdges };
        onSelectionChange?.(params);
        store.getState().onSelectionChangeHandlers.forEach((fn) => fn(params));
    }, [selectedNodes, selectedEdges, onSelectionChange]);
    return null;
}
const changeSelector = (s) => !!s.onSelectionChangeHandlers;
function SelectionListener({ onSelectionChange, }) {
    const storeHasSelectionChangeHandlers = useStore(changeSelector);
    if (onSelectionChange || storeHasSelectionChangeHandlers) {
        return jsx(SelectionListenerInner, { onSelectionChange: onSelectionChange });
    }
    return null;
}

const defaultNodeOrigin = [0, 0];
const defaultViewport = { x: 0, y: 0, zoom: 1 };

/*
 * This component helps us to update the store with the values coming from the user.
 * We distinguish between values we can update directly with `useDirectStoreUpdater` (like `snapGrid`)
 * and values that have a dedicated setter function in the store (like `setNodes`).
 */
// These fields exist in the global store, and we need to keep them up to date
const reactFlowFieldsToTrack = [
    'nodes',
    'edges',
    'defaultNodes',
    'defaultEdges',
    'onConnect',
    'onConnectStart',
    'onConnectEnd',
    'onClickConnectStart',
    'onClickConnectEnd',
    'nodesDraggable',
    'autoPanOnNodeFocus',
    'nodesConnectable',
    'nodesFocusable',
    'edgesFocusable',
    'edgesReconnectable',
    'elevateNodesOnSelect',
    'elevateEdgesOnSelect',
    'minZoom',
    'maxZoom',
    'nodeExtent',
    'onNodesChange',
    'onEdgesChange',
    'elementsSelectable',
    'connectionMode',
    'snapGrid',
    'snapToGrid',
    'translateExtent',
    'connectOnClick',
    'defaultEdgeOptions',
    'fitView',
    'fitViewOptions',
    'onNodesDelete',
    'onEdgesDelete',
    'onDelete',
    'onNodeDrag',
    'onNodeDragStart',
    'onNodeDragStop',
    'onSelectionDrag',
    'onSelectionDragStart',
    'onSelectionDragStop',
    'onMoveStart',
    'onMove',
    'onMoveEnd',
    'noPanClassName',
    'nodeOrigin',
    'autoPanOnConnect',
    'autoPanOnNodeDrag',
    'onError',
    'connectionRadius',
    'isValidConnection',
    'selectNodesOnDrag',
    'nodeDragThreshold',
    'connectionDragThreshold',
    'onBeforeDelete',
    'debug',
    'autoPanSpeed',
    'ariaLabelConfig',
    'zIndexMode',
];
// rfId doesn't exist in ReactFlowProps, but it's one of the fields we want to update
const fieldsToTrack = [...reactFlowFieldsToTrack, 'rfId'];
const selector$k = (s) => ({
    setNodes: s.setNodes,
    setEdges: s.setEdges,
    setMinZoom: s.setMinZoom,
    setMaxZoom: s.setMaxZoom,
    setTranslateExtent: s.setTranslateExtent,
    setNodeExtent: s.setNodeExtent,
    reset: s.reset,
    setDefaultNodesAndEdges: s.setDefaultNodesAndEdges,
});
const initPrevValues = {
    /*
     * these are values that are also passed directly to other components
     * than the StoreUpdater. We can reduce the number of setStore calls
     * by setting the same values here as prev fields.
     */
    translateExtent: infiniteExtent,
    nodeOrigin: defaultNodeOrigin,
    minZoom: 0.5,
    maxZoom: 2,
    elementsSelectable: true,
    noPanClassName: 'nopan',
    rfId: '1',
};
function StoreUpdater(props) {
    const { setNodes, setEdges, setMinZoom, setMaxZoom, setTranslateExtent, setNodeExtent, reset, setDefaultNodesAndEdges, } = useStore(selector$k, shallow$1);
    const store = useStoreApi();
    useEffect(() => {
        setDefaultNodesAndEdges(props.defaultNodes, props.defaultEdges);
        return () => {
            // when we reset the store we also need to reset the previous fields
            previousFields.current = initPrevValues;
            reset();
        };
    }, []);
    const previousFields = useRef(initPrevValues);
    useEffect(() => {
        for (const fieldName of fieldsToTrack) {
            const fieldValue = props[fieldName];
            const previousFieldValue = previousFields.current[fieldName];
            if (fieldValue === previousFieldValue)
                continue;
            if (typeof props[fieldName] === 'undefined')
                continue;
            // Custom handling with dedicated setters for some fields
            if (fieldName === 'nodes')
                setNodes(fieldValue);
            else if (fieldName === 'edges')
                setEdges(fieldValue);
            else if (fieldName === 'minZoom')
                setMinZoom(fieldValue);
            else if (fieldName === 'maxZoom')
                setMaxZoom(fieldValue);
            else if (fieldName === 'translateExtent')
                setTranslateExtent(fieldValue);
            else if (fieldName === 'nodeExtent')
                setNodeExtent(fieldValue);
            else if (fieldName === 'ariaLabelConfig')
                store.setState({ ariaLabelConfig: mergeAriaLabelConfig(fieldValue) });
            // Renamed fields
            else if (fieldName === 'fitView')
                store.setState({ fitViewQueued: fieldValue });
            else if (fieldName === 'fitViewOptions')
                store.setState({ fitViewOptions: fieldValue });
            // General case
            else
                store.setState({ [fieldName]: fieldValue });
        }
        previousFields.current = props;
    }, 
    // Only re-run the effect if one of the fields we track changes
    fieldsToTrack.map((fieldName) => props[fieldName]));
    return null;
}

function getMediaQuery() {
    if (typeof window === 'undefined' || !window.matchMedia) {
        return null;
    }
    return window.matchMedia('(prefers-color-scheme: dark)');
}
/**
 * Hook for receiving the current color mode class 'dark' or 'light'.
 *
 * @internal
 * @param colorMode - The color mode to use ('dark', 'light' or 'system')
 */
function useColorModeClass(colorMode) {
    const [colorModeClass, setColorModeClass] = useState(colorMode === 'system' ? null : colorMode);
    useEffect(() => {
        if (colorMode !== 'system') {
            setColorModeClass(colorMode);
            return;
        }
        const mediaQuery = getMediaQuery();
        const updateColorModeClass = () => setColorModeClass(mediaQuery?.matches ? 'dark' : 'light');
        updateColorModeClass();
        mediaQuery?.addEventListener('change', updateColorModeClass);
        return () => {
            mediaQuery?.removeEventListener('change', updateColorModeClass);
        };
    }, [colorMode]);
    return colorModeClass !== null ? colorModeClass : getMediaQuery()?.matches ? 'dark' : 'light';
}

const defaultDoc = typeof document !== 'undefined' ? document : null;
/**
 * This hook lets you listen for specific key codes and tells you whether they are
 * currently pressed or not.
 *
 * @public
 * @param options - Options
 *
 * @example
 * ```tsx
 *import { useKeyPress } from '@xyflow/react';
 *
 *export default function () {
 *  const spacePressed = useKeyPress('Space');
 *  const cmdAndSPressed = useKeyPress(['Meta+s', 'Strg+s']);
 *
 *  return (
 *    <div>
 *     {spacePressed && <p>Space pressed!</p>}
 *     {cmdAndSPressed && <p>Cmd + S pressed!</p>}
 *    </div>
 *  );
 *}
 *```
 */
function useKeyPress(
/**
 * The key code (string or array of strings) specifies which key(s) should trigger
 * an action.
 *
 * A **string** can represent:
 * - A **single key**, e.g. `'a'`
 * - A **key combination**, using `'+'` to separate keys, e.g. `'a+d'`
 *
 * An  **array of strings** represents **multiple possible key inputs**. For example, `['a', 'd+s']`
 * means the user can press either the single key `'a'` or the combination of `'d'` and `'s'`.
 * @default null
 */
keyCode = null, options = { target: defaultDoc, actInsideInputWithModifier: true }) {
    const [keyPressed, setKeyPressed] = useState(false);
    // we need to remember if a modifier key is pressed in order to track it
    const modifierPressed = useRef(false);
    // we need to remember the pressed keys in order to support combinations
    const pressedKeys = useRef(new Set([]));
    /*
     * keyCodes = array with single keys [['a']] or key combinations [['a', 's']]
     * keysToWatch = array with all keys flattened ['a', 'd', 'ShiftLeft']
     * used to check if we store event.code or event.key. When the code is in the list of keysToWatch
     * we use the code otherwise the key. Explainer: When you press the left "command" key, the code is "MetaLeft"
     * and the key is "Meta". We want users to be able to pass keys and codes so we assume that the key is meant when
     * we can't find it in the list of keysToWatch.
     */
    const [keyCodes, keysToWatch] = useMemo(() => {
        if (keyCode !== null) {
            const keyCodeArr = Array.isArray(keyCode) ? keyCode : [keyCode];
            const keys = keyCodeArr
                .filter((kc) => typeof kc === 'string')
                /*
                 * we first replace all '+' with '\n'  which we will use to split the keys on
                 * then we replace '\n\n' with '\n+', this way we can also support the combination 'key++'
                 * in the end we simply split on '\n' to get the key array
                 */
                .map((kc) => kc.replace(/\+/g, '\n').replace('\n\n', '\n+').split('\n'));
            const keysFlat = keys.reduce((res, item) => res.concat(...item), []);
            return [keys, keysFlat];
        }
        return [[], []];
    }, [keyCode]);
    useEffect(() => {
        const target = options?.target ?? defaultDoc;
        const actInsideInputWithModifier = options?.actInsideInputWithModifier ?? true;
        if (keyCode !== null) {
            const downHandler = (event) => {
                modifierPressed.current = event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
                const preventAction = (!modifierPressed.current || (modifierPressed.current && !actInsideInputWithModifier)) &&
                    isInputDOMNode(event);
                if (preventAction) {
                    return false;
                }
                const keyOrCode = useKeyOrCode(event.code, keysToWatch);
                pressedKeys.current.add(event[keyOrCode]);
                if (isMatchingKey(keyCodes, pressedKeys.current, false)) {
                    const target = (event.composedPath?.()?.[0] || event.target);
                    const isInteractiveElement = target?.nodeName === 'BUTTON' || target?.nodeName === 'A';
                    if (options.preventDefault !== false && (modifierPressed.current || !isInteractiveElement)) {
                        event.preventDefault();
                    }
                    setKeyPressed(true);
                }
            };
            const upHandler = (event) => {
                const keyOrCode = useKeyOrCode(event.code, keysToWatch);
                if (isMatchingKey(keyCodes, pressedKeys.current, true)) {
                    setKeyPressed(false);
                    pressedKeys.current.clear();
                }
                else {
                    pressedKeys.current.delete(event[keyOrCode]);
                }
                // fix for Mac: when cmd key is pressed, keyup is not triggered for any other key, see: https://stackoverflow.com/questions/27380018/when-cmd-key-is-kept-pressed-keyup-is-not-triggered-for-any-other-key
                if (event.key === 'Meta') {
                    pressedKeys.current.clear();
                }
                modifierPressed.current = false;
            };
            const resetHandler = () => {
                pressedKeys.current.clear();
                setKeyPressed(false);
            };
            target?.addEventListener('keydown', downHandler);
            target?.addEventListener('keyup', upHandler);
            window.addEventListener('blur', resetHandler);
            window.addEventListener('contextmenu', resetHandler);
            return () => {
                target?.removeEventListener('keydown', downHandler);
                target?.removeEventListener('keyup', upHandler);
                window.removeEventListener('blur', resetHandler);
                window.removeEventListener('contextmenu', resetHandler);
            };
        }
    }, [keyCode, setKeyPressed]);
    return keyPressed;
}
// utils
function isMatchingKey(keyCodes, pressedKeys, isUp) {
    return (keyCodes
        /*
         * we only want to compare same sizes of keyCode definitions
         * and pressed keys. When the user specified 'Meta' as a key somewhere
         * this would also be truthy without this filter when user presses 'Meta' + 'r'
         */
        .filter((keys) => isUp || keys.length === pressedKeys.size)
        /*
         * since we want to support multiple possibilities only one of the
         * combinations need to be part of the pressed keys
         */
        .some((keys) => keys.every((k) => pressedKeys.has(k))));
}
function useKeyOrCode(eventCode, keysToWatch) {
    return keysToWatch.includes(eventCode) ? 'code' : 'key';
}

/**
 * Hook for getting viewport helper functions.
 *
 * @internal
 * @returns viewport helper functions
 */
const useViewportHelper = () => {
    const store = useStoreApi();
    return useMemo(() => {
        return {
            zoomIn: async (options) => {
                const { panZoom } = store.getState();
                return panZoom ? panZoom.scaleBy(1.2, options) : false;
            },
            zoomOut: async (options) => {
                const { panZoom } = store.getState();
                return panZoom ? panZoom.scaleBy(1 / 1.2, options) : false;
            },
            zoomTo: async (zoomLevel, options) => {
                const { panZoom } = store.getState();
                return panZoom ? panZoom.scaleTo(zoomLevel, options) : false;
            },
            getZoom: () => store.getState().transform[2],
            setViewport: async (viewport, options) => {
                const { transform: [tX, tY, tZoom], panZoom, } = store.getState();
                if (!panZoom) {
                    return false;
                }
                await panZoom.setViewport({
                    x: viewport.x ?? tX,
                    y: viewport.y ?? tY,
                    zoom: viewport.zoom ?? tZoom,
                }, options);
                return true;
            },
            getViewport: () => {
                const [x, y, zoom] = store.getState().transform;
                return { x, y, zoom };
            },
            setCenter: async (x, y, options) => {
                return store.getState().setCenter(x, y, options);
            },
            fitBounds: async (bounds, options) => {
                const { width, height, minZoom, maxZoom, panZoom } = store.getState();
                const viewport = getViewportForBounds(bounds, width, height, minZoom, maxZoom, options?.padding ?? 0.1);
                if (!panZoom) {
                    return false;
                }
                await panZoom.setViewport(viewport, {
                    duration: options?.duration,
                    ease: options?.ease,
                    interpolate: options?.interpolate,
                });
                return true;
            },
            screenToFlowPosition: (clientPosition, options = {}) => {
                const { transform, snapGrid, snapToGrid, domNode } = store.getState();
                if (!domNode) {
                    return clientPosition;
                }
                const { x: domX, y: domY } = domNode.getBoundingClientRect();
                const correctedPosition = {
                    x: clientPosition.x - domX,
                    y: clientPosition.y - domY,
                };
                const _snapGrid = options.snapGrid ?? snapGrid;
                const _snapToGrid = options.snapToGrid ?? snapToGrid;
                return pointToRendererPoint(correctedPosition, transform, _snapToGrid, _snapGrid);
            },
            flowToScreenPosition: (flowPosition) => {
                const { transform, domNode } = store.getState();
                if (!domNode) {
                    return flowPosition;
                }
                const { x: domX, y: domY } = domNode.getBoundingClientRect();
                const rendererPosition = rendererPointToPoint(flowPosition, transform);
                return {
                    x: rendererPosition.x + domX,
                    y: rendererPosition.y + domY,
                };
            },
        };
    }, []);
};

/*
 * This function applies changes to nodes or edges that are triggered by React Flow internally.
 * When you drag a node for example, React Flow will send a position change update.
 * This function then applies the changes and returns the updated elements.
 */
function applyChanges(changes, elements) {
    const updatedElements = [];
    /*
     * By storing a map of changes for each element, we can a quick lookup as we
     * iterate over the elements array!
     */
    const changesMap = new Map();
    const addItemChanges = [];
    for (const change of changes) {
        if (change.type === 'add') {
            addItemChanges.push(change);
            continue;
        }
        else if (change.type === 'remove' || change.type === 'replace') {
            /*
             * For a 'remove' change we can safely ignore any other changes queued for
             * the same element, it's going to be removed anyway!
             */
            changesMap.set(change.id, [change]);
        }
        else {
            const elementChanges = changesMap.get(change.id);
            if (elementChanges) {
                /*
                 * If we have some changes queued already, we can do a mutable update of
                 * that array and save ourselves some copying.
                 */
                elementChanges.push(change);
            }
            else {
                changesMap.set(change.id, [change]);
            }
        }
    }
    for (const element of elements) {
        const changes = changesMap.get(element.id);
        /*
         * When there are no changes for an element we can just push it unmodified,
         * no need to copy it.
         */
        if (!changes) {
            updatedElements.push(element);
            continue;
        }
        // If we have a 'remove' change queued, it'll be the only change in the array
        if (changes[0].type === 'remove') {
            continue;
        }
        if (changes[0].type === 'replace') {
            updatedElements.push({ ...changes[0].item });
            continue;
        }
        /**
         * For other types of changes, we want to start with a shallow copy of the
         * object so React knows this element has changed. Sequential changes will
         * each _mutate_ this object, so there's only ever one copy.
         */
        const updatedElement = { ...element };
        for (const change of changes) {
            applyChange(change, updatedElement);
        }
        updatedElements.push(updatedElement);
    }
    /*
     * we need to wait for all changes to be applied before adding new items
     * to be able to add them at the correct index
     */
    if (addItemChanges.length) {
        addItemChanges.forEach((change) => {
            if (change.index !== undefined) {
                updatedElements.splice(change.index, 0, { ...change.item });
            }
            else {
                updatedElements.push({ ...change.item });
            }
        });
    }
    return updatedElements;
}
// Applies a single change to an element. This is a *mutable* update.
function applyChange(change, element) {
    switch (change.type) {
        case 'select': {
            element.selected = change.selected;
            break;
        }
        case 'position': {
            if (typeof change.position !== 'undefined') {
                element.position = change.position;
            }
            if (typeof change.dragging !== 'undefined') {
                element.dragging = change.dragging;
            }
            break;
        }
        case 'dimensions': {
            if (typeof change.dimensions !== 'undefined') {
                element.measured = {
                    ...change.dimensions,
                };
                if (change.setAttributes) {
                    if (change.setAttributes === true || change.setAttributes === 'width') {
                        element.width = change.dimensions.width;
                    }
                    if (change.setAttributes === true || change.setAttributes === 'height') {
                        element.height = change.dimensions.height;
                    }
                }
            }
            if (typeof change.resizing === 'boolean') {
                element.resizing = change.resizing;
            }
            break;
        }
    }
}
/**
 * Drop in function that applies node changes to an array of nodes.
 * @public
 * @param changes - Array of changes to apply.
 * @param nodes - Array of nodes to apply the changes to.
 * @returns Array of updated nodes.
 * @example
 *```tsx
 *const { useState, useCallback } = craftercms.libs.React;
 *import { ReactFlow, applyNodeChanges, type Node, type Edge, type OnNodesChange } from '@xyflow/react';
 *
 *export default function Flow() {
 *  const [nodes, setNodes] = useState<Node[]>([]);
 *  const [edges, setEdges] = useState<Edge[]>([]);
 *  const onNodesChange: OnNodesChange = useCallback(
 *    (changes) => {
 *      setNodes((oldNodes) => applyNodeChanges(changes, oldNodes));
 *    },
 *    [setNodes],
 *  );
 *
 *  return (
 *    <ReactFlow nodes={nodes} edges={edges} onNodesChange={onNodesChange} />
 *  );
 *}
 *```
 * @remarks Various events on the <ReactFlow /> component can produce an {@link NodeChange}
 * that describes how to update the edges of your flow in some way.
 * If you don't need any custom behaviour, this util can be used to take an array
 * of these changes and apply them to your edges.
 */
function applyNodeChanges(changes, nodes) {
    return applyChanges(changes, nodes);
}
/**
 * Drop in function that applies edge changes to an array of edges.
 * @public
 * @param changes - Array of changes to apply.
 * @param edges - Array of edge to apply the changes to.
 * @returns Array of updated edges.
 * @example
 * ```tsx
 *const { useState, useCallback } = craftercms.libs.React;
 *import { ReactFlow, applyEdgeChanges } from '@xyflow/react';
 *
 *export default function Flow() {
 *  const [nodes, setNodes] = useState([]);
 *  const [edges, setEdges] = useState([]);
 *  const onEdgesChange = useCallback(
 *    (changes) => {
 *      setEdges((oldEdges) => applyEdgeChanges(changes, oldEdges));
 *    },
 *    [setEdges],
 *  );
 *
 *  return (
 *    <ReactFlow nodes={nodes} edges={edges} onEdgesChange={onEdgesChange} />
 *  );
 *}
 *```
 * @remarks Various events on the <ReactFlow /> component can produce an {@link EdgeChange}
 * that describes how to update the edges of your flow in some way.
 * If you don't need any custom behaviour, this util can be used to take an array
 * of these changes and apply them to your edges.
 */
function applyEdgeChanges(changes, edges) {
    return applyChanges(changes, edges);
}
function createSelectionChange(id, selected) {
    return {
        id,
        type: 'select',
        selected,
    };
}
function getSelectionChanges(items, selectedIds = new Set()) {
    const changes = [];
    for (const [id, item] of items) {
        const willBeSelected = selectedIds.has(id);
        // we don't want to set all items to selected=false on the first selection
        if (!(item.selected === undefined && !willBeSelected) && item.selected !== willBeSelected) {
            changes.push(createSelectionChange(item.id, willBeSelected));
        }
    }
    return changes;
}
function getElementsDiffChanges({ items = [], lookup, }) {
    const changes = [];
    const itemsLookup = new Map(items.map((item) => [item.id, item]));
    for (const [index, item] of items.entries()) {
        const lookupItem = lookup.get(item.id);
        const storeItem = lookupItem?.internals?.userNode ?? lookupItem;
        if (storeItem !== undefined && storeItem !== item) {
            changes.push({ id: item.id, item: item, type: 'replace' });
        }
        if (storeItem === undefined) {
            changes.push({ item: item, type: 'add', index });
        }
    }
    for (const [id] of lookup) {
        const nextNode = itemsLookup.get(id);
        if (nextNode === undefined) {
            changes.push({ id, type: 'remove' });
        }
    }
    return changes;
}
function elementToRemoveChange(item) {
    return {
        id: item.id,
        type: 'remove',
    };
}

const defaultOnError = createDevWarn();
function addEdge(edgeParams, edges, options = {}) {
    return addEdge$1(edgeParams, edges, {
        ...options,
        onError: options.onError ?? defaultOnError,
    });
}

/**
 * Test whether an object is usable as an [`Node`](/api-reference/types/node).
 * In TypeScript this is a type guard that will narrow the type of whatever you pass in to
 * [`Node`](/api-reference/types/node) if it returns `true`.
 *
 * @public
 * @remarks In TypeScript this is a type guard that will narrow the type of whatever you pass in to Node if it returns true
 * @param element - The element to test.
 * @returns Tests whether the provided value can be used as a `Node`. If you're using TypeScript,
 * this function acts as a type guard and will narrow the type of the value to `Node` if it returns
 * `true`.
 *
 * @example
 * ```js
 *import { isNode } from '@xyflow/react';
 *
 *if (isNode(node)) {
 * // ...
 *}
 *```
 */
const isNode = (element) => isNodeBase(element);
/**
 * Test whether an object is usable as an [`Edge`](/api-reference/types/edge).
 * In TypeScript this is a type guard that will narrow the type of whatever you pass in to
 * [`Edge`](/api-reference/types/edge) if it returns `true`.
 *
 * @public
 * @remarks In TypeScript this is a type guard that will narrow the type of whatever you pass in to Edge if it returns true
 * @param element - The element to test
 * @returns Tests whether the provided value can be used as an `Edge`. If you're using TypeScript,
 * this function acts as a type guard and will narrow the type of the value to `Edge` if it returns
 * `true`.
 *
 * @example
 * ```js
 *import { isEdge } from '@xyflow/react';
 *
 *if (isEdge(edge)) {
 * // ...
 *}
 *```
 */
const isEdge = (element) => isEdgeBase(element);
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
function fixedForwardRef(render) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return forwardRef(render);
}

// we need this hook to prevent a warning when using react-flow in SSR
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * This hook returns a queue that can be used to batch updates.
 *
 * @param runQueue - a function that gets called when the queue is flushed
 * @internal
 *
 * @returns a Queue object
 */
function useQueue(runQueue) {
    /*
     * Because we're using a ref above, we need some way to let React know when to
     * actually process the queue. We increment this number any time we mutate the
     * queue, creating a new state to trigger the layout effect below.
     * Using a boolean dirty flag here instead would lead to issues related to
     * automatic batching. (https://github.com/xyflow/xyflow/issues/4779)
     */
    const [serial, setSerial] = useState(BigInt(0));
    /*
     * A reference of all the batched updates to process before the next render. We
     * want a reference here so multiple synchronous calls to `setNodes` etc can be
     * batched together.
     */
    const [queue] = useState(() => createQueue(() => setSerial(n => n + BigInt(1))));
    /*
     * Layout effects are guaranteed to run before the next render which means we
     * shouldn't run into any issues with stale state or weird issues that come from
     * rendering things one frame later than expected (we used to use `setTimeout`).
     */
    useIsomorphicLayoutEffect(() => {
        const queueItems = queue.get();
        if (queueItems.length) {
            runQueue(queueItems);
            queue.reset();
        }
    }, [serial]);
    return queue;
}
function createQueue(cb) {
    let queue = [];
    return {
        get: () => queue,
        reset: () => {
            queue = [];
        },
        push: (item) => {
            queue.push(item);
            cb();
        },
    };
}

const BatchContext = createContext(null);
/**
 * This is a context provider that holds and processes the node and edge update queues
 * that are needed to handle setNodes, addNodes, setEdges and addEdges.
 *
 * @internal
 */
function BatchProvider({ children, }) {
    const store = useStoreApi();
    const nodeQueueHandler = useCallback((queueItems) => {
        const { nodes = [], setNodes, hasDefaultNodes, onNodesChange, nodeLookup, fitViewQueued, onNodesChangeMiddlewareMap, } = store.getState();
        /*
         * This is essentially an `Array.reduce` in imperative clothing. Processing
         * this queue is a relatively hot path so we'd like to avoid the overhead of
         * array methods where we can.
         */
        let next = nodes;
        for (const payload of queueItems) {
            next = typeof payload === 'function' ? payload(next) : payload;
        }
        let changes = getElementsDiffChanges({
            items: next,
            lookup: nodeLookup,
        });
        for (const middleware of onNodesChangeMiddlewareMap.values()) {
            changes = middleware(changes);
        }
        if (hasDefaultNodes) {
            setNodes(next);
        }
        // We only want to fire onNodesChange if there are changes to the nodes
        if (changes.length > 0) {
            onNodesChange?.(changes);
        }
        else if (fitViewQueued) {
            // If there are no changes to the nodes, we still need to call setNodes
            // to trigger a re-render and fitView.
            window.requestAnimationFrame(() => {
                const { fitViewQueued, nodes, setNodes } = store.getState();
                if (fitViewQueued) {
                    setNodes(nodes);
                }
            });
        }
    }, []);
    const nodeQueue = useQueue(nodeQueueHandler);
    const edgeQueueHandler = useCallback((queueItems) => {
        const { edges = [], setEdges, hasDefaultEdges, onEdgesChange, edgeLookup } = store.getState();
        let next = edges;
        for (const payload of queueItems) {
            next = typeof payload === 'function' ? payload(next) : payload;
        }
        if (hasDefaultEdges) {
            setEdges(next);
        }
        else if (onEdgesChange) {
            onEdgesChange(getElementsDiffChanges({
                items: next,
                lookup: edgeLookup,
            }));
        }
    }, []);
    const edgeQueue = useQueue(edgeQueueHandler);
    const value = useMemo(() => ({ nodeQueue, edgeQueue }), []);
    return jsx(BatchContext.Provider, { value: value, children: children });
}
function useBatchContext() {
    const batchContext = useContext(BatchContext);
    if (!batchContext) {
        throw new Error('useBatchContext must be used within a BatchProvider');
    }
    return batchContext;
}

const selector$j = (s) => !!s.panZoom;
/**
 * This hook returns a ReactFlowInstance that can be used to update nodes and edges, manipulate the viewport, or query the current state of the flow.
 *
 * @public
 * @example
 * ```jsx
 *const { useCallback, useState } = craftercms.libs.React;
 *import { useReactFlow } from '@xyflow/react';
 *
 *export function NodeCounter() {
 *  const reactFlow = useReactFlow();
 *  const [count, setCount] = useState(0);
 *  const countNodes = useCallback(() => {
 *    setCount(reactFlow.getNodes().length);
 *    // you need to pass it as a dependency if you are using it with useEffect or useCallback
 *    // because at the first render, it's not initialized yet and some functions might not work.
 *  }, [reactFlow]);
 *
 *  return (
 *    <div>
 *      <button onClick={countNodes}>Update count</button>
 *      <p>There are {count} nodes in the flow.</p>
 *    </div>
 *  );
 *}
 *```
 */
function useReactFlow() {
    const viewportHelper = useViewportHelper();
    const store = useStoreApi();
    const batchContext = useBatchContext();
    const viewportInitialized = useStore(selector$j);
    const generalHelper = useMemo(() => {
        const getInternalNode = (id) => store.getState().nodeLookup.get(id);
        const setNodes = (payload) => {
            batchContext.nodeQueue.push(payload);
        };
        const setEdges = (payload) => {
            batchContext.edgeQueue.push(payload);
        };
        const getNodeRect = (node) => {
            const { nodeLookup, nodeOrigin } = store.getState();
            const nodeToUse = isNode(node) ? node : nodeLookup.get(node.id);
            const position = nodeToUse.parentId
                ? evaluateAbsolutePosition(nodeToUse.position, nodeToUse.measured, nodeToUse.parentId, nodeLookup, nodeOrigin)
                : nodeToUse.position;
            const nodeWithPosition = {
                ...nodeToUse,
                position,
                width: nodeToUse.measured?.width ?? nodeToUse.width,
                height: nodeToUse.measured?.height ?? nodeToUse.height,
            };
            // Child positions already account for the flow origin above.
            return nodeToRect(nodeWithPosition, nodeToUse.parentId ? undefined : nodeOrigin);
        };
        const updateNode = (id, nodeUpdate, options = { replace: false }) => {
            setNodes((prevNodes) => prevNodes.map((node) => {
                if (node.id === id) {
                    const nextNode = typeof nodeUpdate === 'function' ? nodeUpdate(node) : nodeUpdate;
                    return options.replace && isNode(nextNode) ? nextNode : { ...node, ...nextNode };
                }
                return node;
            }));
        };
        const updateEdge = (id, edgeUpdate, options = { replace: false }) => {
            setEdges((prevEdges) => prevEdges.map((edge) => {
                if (edge.id === id) {
                    const nextEdge = typeof edgeUpdate === 'function' ? edgeUpdate(edge) : edgeUpdate;
                    return options.replace && isEdge(nextEdge) ? nextEdge : { ...edge, ...nextEdge };
                }
                return edge;
            }));
        };
        return {
            getNodes: () => store.getState().nodes.map((n) => ({ ...n })),
            getNode: (id) => getInternalNode(id)?.internals.userNode,
            getInternalNode,
            getEdges: () => {
                const { edges = [] } = store.getState();
                return edges.map((e) => ({ ...e }));
            },
            getEdge: (id) => store.getState().edgeLookup.get(id),
            setNodes,
            setEdges,
            addNodes: (payload) => {
                const newNodes = Array.isArray(payload) ? payload : [payload];
                batchContext.nodeQueue.push((nodes) => [...nodes, ...newNodes]);
            },
            addEdges: (payload) => {
                const newEdges = Array.isArray(payload) ? payload : [payload];
                batchContext.edgeQueue.push((edges) => [...edges, ...newEdges]);
            },
            toObject: () => {
                const { nodes = [], edges = [], transform } = store.getState();
                const [x, y, zoom] = transform;
                return {
                    nodes: nodes.map((n) => ({ ...n })),
                    edges: edges.map((e) => ({ ...e })),
                    viewport: {
                        x,
                        y,
                        zoom,
                    },
                };
            },
            deleteElements: async ({ nodes: nodesToRemove = [], edges: edgesToRemove = [] }) => {
                const { nodes, edges, onNodesDelete, onEdgesDelete, triggerNodeChanges, triggerEdgeChanges, onDelete, onBeforeDelete, } = store.getState();
                const { nodes: matchingNodes, edges: matchingEdges } = await getElementsToRemove({
                    nodesToRemove,
                    edgesToRemove,
                    nodes,
                    edges,
                    onBeforeDelete,
                });
                const hasMatchingEdges = matchingEdges.length > 0;
                const hasMatchingNodes = matchingNodes.length > 0;
                if (hasMatchingEdges) {
                    const edgeChanges = matchingEdges.map(elementToRemoveChange);
                    onEdgesDelete?.(matchingEdges);
                    triggerEdgeChanges(edgeChanges);
                }
                if (hasMatchingNodes) {
                    const nodeChanges = matchingNodes.map(elementToRemoveChange);
                    onNodesDelete?.(matchingNodes);
                    triggerNodeChanges(nodeChanges);
                }
                if (hasMatchingNodes || hasMatchingEdges) {
                    onDelete?.({ nodes: matchingNodes, edges: matchingEdges });
                }
                return { deletedNodes: matchingNodes, deletedEdges: matchingEdges };
            },
            /**
             * Partial is defined as "the 2 nodes/areas are intersecting partially".
             * If a is contained in b or b is contained in a, they are both
             * considered fully intersecting.
             */
            getIntersectingNodes: (nodeOrRect, partially = true, nodes) => {
                const isRect = isRectObject(nodeOrRect);
                const nodeRect = isRect ? nodeOrRect : getNodeRect(nodeOrRect);
                const hasNodesOption = nodes !== undefined;
                if (!nodeRect) {
                    return [];
                }
                const { nodeOrigin } = store.getState();
                return (nodes || store.getState().nodes).filter((n) => {
                    const internalNode = store.getState().nodeLookup.get(n.id);
                    if (internalNode && !isRect && (n.id === nodeOrRect.id || !internalNode.internals.positionAbsolute)) {
                        return false;
                    }
                    const currNodeRect = nodeToRect(hasNodesOption ? n : internalNode, nodeOrigin);
                    const overlappingArea = getOverlappingArea(currNodeRect, nodeRect);
                    const partiallyVisible = partially && overlappingArea > 0;
                    return (partiallyVisible ||
                        overlappingArea >= currNodeRect.width * currNodeRect.height ||
                        overlappingArea >= nodeRect.width * nodeRect.height);
                });
            },
            isNodeIntersecting: (nodeOrRect, area, partially = true) => {
                const isRect = isRectObject(nodeOrRect);
                const nodeRect = isRect ? nodeOrRect : getNodeRect(nodeOrRect);
                if (!nodeRect) {
                    return false;
                }
                const overlappingArea = getOverlappingArea(nodeRect, area);
                const partiallyVisible = partially && overlappingArea > 0;
                return (partiallyVisible ||
                    overlappingArea >= area.width * area.height ||
                    overlappingArea >= nodeRect.width * nodeRect.height);
            },
            updateNode,
            updateNodeData: (id, dataUpdate, options = { replace: false }) => {
                updateNode(id, (node) => {
                    const nextData = typeof dataUpdate === 'function' ? dataUpdate(node) : dataUpdate;
                    return options.replace ? { ...node, data: nextData } : { ...node, data: { ...node.data, ...nextData } };
                }, options);
            },
            updateEdge,
            updateEdgeData: (id, dataUpdate, options = { replace: false }) => {
                updateEdge(id, (edge) => {
                    const nextData = typeof dataUpdate === 'function' ? dataUpdate(edge) : dataUpdate;
                    return options.replace ? { ...edge, data: nextData } : { ...edge, data: { ...edge.data, ...nextData } };
                }, options);
            },
            getNodesBounds: (nodes) => {
                const { nodeLookup, nodeOrigin } = store.getState();
                return getNodesBounds(nodes, { nodeLookup, nodeOrigin });
            },
            getHandleConnections: ({ type, id, nodeId }) => Array.from(store
                .getState()
                .connectionLookup.get(`${nodeId}-${type}${id ? `-${id}` : ''}`)
                ?.values() ?? []),
            getNodeConnections: ({ type, handleId, nodeId }) => Array.from(store
                .getState()
                .connectionLookup.get(`${nodeId}${type ? (handleId ? `-${type}-${handleId}` : `-${type}`) : ''}`)
                ?.values() ?? []),
            fitView: async (options) => {
                // We either create a new Promise or reuse the existing one
                // Even if fitView is called multiple times in a row, we only end up with a single Promise
                const fitViewResolver = store.getState().fitViewResolver ?? withResolvers();
                // We schedule a fitView by setting fitViewQueued and triggering a setNodes
                store.setState({ fitViewQueued: true, fitViewOptions: options, fitViewResolver });
                batchContext.nodeQueue.push((nodes) => [...nodes]);
                return fitViewResolver.promise;
            },
        };
    }, []);
    return useMemo(() => {
        return {
            ...generalHelper,
            ...viewportHelper,
            viewportInitialized,
        };
    }, [viewportInitialized]);
}

const selected = (item) => item.selected;
const win$1 = typeof window !== 'undefined' ? window : undefined;
/**
 * Hook for handling global key events.
 *
 * @internal
 */
function useGlobalKeyHandler({ deleteKeyCode, multiSelectionKeyCode, }) {
    const store = useStoreApi();
    const { deleteElements } = useReactFlow();
    const deleteKeyPressed = useKeyPress(deleteKeyCode, { actInsideInputWithModifier: false });
    const multiSelectionKeyPressed = useKeyPress(multiSelectionKeyCode, { target: win$1 });
    useEffect(() => {
        if (deleteKeyPressed) {
            const { edges, nodes } = store.getState();
            deleteElements({ nodes: nodes.filter(selected), edges: edges.filter(selected) });
            store.setState({ nodesSelectionActive: false });
        }
    }, [deleteKeyPressed]);
    useEffect(() => {
        store.setState({ multiSelectionActive: multiSelectionKeyPressed });
    }, [multiSelectionKeyPressed]);
}

/**
 * Hook for handling resize events.
 *
 * @internal
 */
function useResizeHandler(domNode) {
    const store = useStoreApi();
    useEffect(() => {
        const updateDimensions = () => {
            if (!domNode.current || !(domNode.current.checkVisibility?.() ?? true)) {
                return false;
            }
            const size = getDimensions(domNode.current);
            if (size.height === 0 || size.width === 0) {
                store.getState().onError?.('004', errorMessages['error004']());
            }
            store.setState({ width: size.width || 500, height: size.height || 500 });
        };
        if (domNode.current) {
            updateDimensions();
            window.addEventListener('resize', updateDimensions);
            const resizeObserver = new ResizeObserver(() => updateDimensions());
            resizeObserver.observe(domNode.current);
            return () => {
                window.removeEventListener('resize', updateDimensions);
                resizeObserver.disconnect();
            };
        }
    }, []);
}

const containerStyle = {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 0,
    left: 0,
};

const selector$i = (s) => ({
    userSelectionActive: s.userSelectionActive,
    lib: s.lib,
    connectionInProgress: s.connection.inProgress,
});
function ZoomPane({ onPaneContextMenu, zoomOnScroll = true, zoomOnPinch = true, panOnScroll = false, panActivationKeyPressed, panOnScrollSpeed = 0.5, panOnScrollMode = PanOnScrollMode.Free, zoomOnDoubleClick = true, panOnDrag = true, defaultViewport, translateExtent, minZoom, maxZoom, zoomActivationKeyCode, preventScrolling = true, children, noWheelClassName, noPanClassName, onViewportChange, isControlledViewport, paneClickDistance, selectionOnDrag, }) {
    const store = useStoreApi();
    const zoomPane = useRef(null);
    const { userSelectionActive, lib, connectionInProgress } = useStore(selector$i, shallow$1);
    const zoomActivationKeyPressed = useKeyPress(zoomActivationKeyCode);
    const panZoom = useRef();
    useResizeHandler(zoomPane);
    const onTransformChange = useCallback((transform) => {
        onViewportChange?.({ x: transform[0], y: transform[1], zoom: transform[2] });
        if (!isControlledViewport) {
            store.setState({ transform });
        }
    }, [onViewportChange, isControlledViewport]);
    useEffect(() => {
        if (zoomPane.current) {
            panZoom.current = XYPanZoom({
                domNode: zoomPane.current,
                minZoom,
                maxZoom,
                translateExtent,
                viewport: defaultViewport,
                onDraggingChange: (paneDragging) => store.setState((prevState) => (prevState.paneDragging === paneDragging ? prevState : { paneDragging })),
                onPanZoomStart: (event, vp) => {
                    const { onViewportChangeStart, onMoveStart } = store.getState();
                    onMoveStart?.(event, vp);
                    onViewportChangeStart?.(vp);
                },
                onPanZoom: (event, vp) => {
                    const { onViewportChange, onMove } = store.getState();
                    onMove?.(event, vp);
                    onViewportChange?.(vp);
                },
                onPanZoomEnd: (event, vp) => {
                    const { onViewportChangeEnd, onMoveEnd } = store.getState();
                    onMoveEnd?.(event, vp);
                    onViewportChangeEnd?.(vp);
                },
            });
            const { x, y, zoom } = panZoom.current.getViewport();
            store.setState({
                panZoom: panZoom.current,
                transform: [x, y, zoom],
                domNode: zoomPane.current.closest('.react-flow'),
            });
            return () => {
                panZoom.current?.destroy();
            };
        }
    }, []);
    useEffect(() => {
        panZoom.current?.update({
            onPaneContextMenu,
            zoomOnScroll,
            zoomOnPinch,
            panOnScroll,
            panActivationKeyPressed,
            panOnScrollSpeed,
            panOnScrollMode,
            zoomOnDoubleClick,
            panOnDrag,
            zoomActivationKeyPressed,
            preventScrolling,
            noPanClassName,
            userSelectionActive,
            noWheelClassName,
            lib,
            onTransformChange,
            connectionInProgress,
            selectionOnDrag,
            paneClickDistance,
        });
    }, [
        onPaneContextMenu,
        zoomOnScroll,
        zoomOnPinch,
        panOnScroll,
        panActivationKeyPressed,
        panOnScrollSpeed,
        panOnScrollMode,
        zoomOnDoubleClick,
        panOnDrag,
        zoomActivationKeyPressed,
        preventScrolling,
        noPanClassName,
        userSelectionActive,
        noWheelClassName,
        lib,
        onTransformChange,
        connectionInProgress,
        selectionOnDrag,
        paneClickDistance,
    ]);
    return (jsx("div", { className: "react-flow__renderer", ref: zoomPane, style: containerStyle, children: children }));
}

const selector$h = (s) => ({
    userSelectionActive: s.userSelectionActive,
    userSelectionRect: s.userSelectionRect,
});
function UserSelection() {
    const { userSelectionActive, userSelectionRect } = useStore(selector$h, shallow$1);
    const isActive = userSelectionActive && userSelectionRect;
    if (!isActive) {
        return null;
    }
    return (jsx("div", { className: "react-flow__selection react-flow__container", style: {
            width: userSelectionRect.width,
            height: userSelectionRect.height,
            transform: `translate(${userSelectionRect.x}px, ${userSelectionRect.y}px)`,
        } }));
}

const wrapHandler = (handler, containerRef) => {
    return (event) => {
        if (event.target !== containerRef.current) {
            return;
        }
        handler?.(event);
    };
};
const selector$g = (s) => ({
    userSelectionActive: s.userSelectionActive,
    elementsSelectable: s.elementsSelectable,
    dragging: s.paneDragging,
    panBy: s.panBy,
    autoPanSpeed: s.autoPanSpeed,
});
function Pane({ isSelecting, selectionKeyPressed, selectionMode = SelectionMode.Full, panOnDrag, autoPanOnSelection, paneClickDistance, selectionOnDrag, onSelectionStart, onSelectionEnd, onPaneClick, onPaneContextMenu, onPaneScroll, onPaneMouseEnter, onPaneMouseMove, onPaneMouseLeave, children, }) {
    const autoPanId = useRef(0);
    const store = useStoreApi();
    const { userSelectionActive, elementsSelectable, dragging, panBy, autoPanSpeed } = useStore(selector$g, shallow$1);
    const isSelectionEnabled = elementsSelectable && (isSelecting || userSelectionActive);
    const container = useRef(null);
    const containerBounds = useRef();
    const selectedNodeIds = useRef(new Set());
    const selectedEdgeIds = useRef(new Set());
    const connectionEndedOnPane = useRef(false);
    // Used to prevent click events when the user lets go of the selectionKey during a selection
    const selectionInProgress = useRef(false);
    // Used for auto pan when approaching the edges of the container during selection
    const position = useRef({ x: 0, y: 0 });
    const autoPanStarted = useRef(false);
    const onClick = (event) => {
        // We prevent click events when the user let go of the selectionKey during a selection
        // We also prevent click events when a connection is in progress
        if (selectionInProgress.current || connectionEndedOnPane.current || store.getState().connection.inProgress) {
            selectionInProgress.current = false;
            connectionEndedOnPane.current = false;
            return;
        }
        const { connectionClickStartHandle, connection, onClickConnectEnd, resetSelectedElements } = store.getState();
        if (connectionClickStartHandle) {
            const connectionClone = structuredClone(connection);
            delete connectionClone.inProgress;
            connectionClone.toPosition = connectionClone.toHandle ? connectionClone.toHandle.position : null;
            onClickConnectEnd?.(event.nativeEvent, connectionClone);
            store.setState({ connectionClickStartHandle: null });
        }
        onPaneClick?.(event);
        resetSelectedElements();
        store.setState({ nodesSelectionActive: false });
    };
    const onContextMenu = (event) => {
        if (Array.isArray(panOnDrag) && panOnDrag?.includes(2)) {
            event.preventDefault();
            return;
        }
        onPaneContextMenu?.(event);
    };
    const onWheel = onPaneScroll ? (event) => onPaneScroll(event) : undefined;
    const onClickCapture = (event) => {
        if (selectionInProgress.current) {
            event.stopPropagation();
            selectionInProgress.current = false;
        }
    };
    // We are using capture here in order to prevent other pointer events
    // to be able to create a selection above a node or an edge
    const onPointerDownCapture = (event) => {
        // Mouse button arrays only restrict mouse input. Let touch panning handle this gesture
        // unless the user explicitly activated selection with the selection key.
        if (event.pointerType === 'touch' && panOnDrag !== false && !selectionKeyPressed) {
            return;
        }
        const { domNode, transform } = store.getState();
        containerBounds.current = domNode?.getBoundingClientRect();
        if (!containerBounds.current)
            return;
        const eventTargetIsContainer = event.target === container.current;
        // if a child element has the 'nokey' class, we don't want to swallow the event and don't start a selection
        const isNoKeyEvent = !eventTargetIsContainer && !!event.target.closest('.nokey');
        const isSelectionActive = (selectionOnDrag && eventTargetIsContainer) || selectionKeyPressed;
        if (isNoKeyEvent || !isSelecting || !isSelectionActive || event.button !== 0 || !event.isPrimary) {
            return;
        }
        event.target?.setPointerCapture?.(event.pointerId);
        selectionInProgress.current = false;
        const { x, y } = getEventPosition(event.nativeEvent, containerBounds.current);
        const userSelectionStartPosition = pointToRendererPoint({ x, y }, transform);
        store.setState({
            userSelectionRect: {
                width: 0,
                height: 0,
                startX: userSelectionStartPosition.x,
                startY: userSelectionStartPosition.y,
                x,
                y,
            },
        });
        if (!eventTargetIsContainer) {
            event.stopPropagation();
            event.preventDefault();
        }
    };
    // We commit the user selection rectangle to the store on auto-panning or pointer move during selection.
    function commitUserSelectionRect(mouseX, mouseY) {
        const { userSelectionRect } = store.getState();
        if (!userSelectionRect) {
            return;
        }
        const { transform, nodeLookup, edgeLookup, connectionLookup, triggerNodeChanges, triggerEdgeChanges, defaultEdgeOptions, } = store.getState();
        const userStartPosition = { x: userSelectionRect.startX, y: userSelectionRect.startY };
        const { x: screenStartX, y: screenStartY } = rendererPointToPoint(userStartPosition, transform);
        // This has to be in screen coordinates, not in flow coordinates.
        // We store the selection rectangle in userSelectionStartPosition coordinates to be able to
        // fix the start position of the selection rectangle when we are auto-panning.
        const nextUserSelectRect = {
            startX: userStartPosition.x,
            startY: userStartPosition.y,
            x: mouseX < screenStartX ? mouseX : screenStartX,
            y: mouseY < screenStartY ? mouseY : screenStartY,
            width: Math.abs(mouseX - screenStartX),
            height: Math.abs(mouseY - screenStartY),
        };
        const prevSelectedNodeIds = selectedNodeIds.current;
        const prevSelectedEdgeIds = selectedEdgeIds.current;
        selectedNodeIds.current = new Set(getNodesInside(nodeLookup, nextUserSelectRect, transform, selectionMode === SelectionMode.Partial, true).map((node) => node.id));
        selectedEdgeIds.current = new Set();
        const edgesSelectable = defaultEdgeOptions?.selectable ?? true;
        // We look for all edges connected to the selected nodes
        for (const nodeId of selectedNodeIds.current) {
            const connections = connectionLookup.get(nodeId);
            if (!connections)
                continue;
            for (const { edgeId } of connections.values()) {
                const edge = edgeLookup.get(edgeId);
                if (edge && (edge.selectable ?? edgesSelectable)) {
                    selectedEdgeIds.current.add(edgeId);
                }
            }
        }
        if (!areSetsEqual(prevSelectedNodeIds, selectedNodeIds.current)) {
            const changes = getSelectionChanges(nodeLookup, selectedNodeIds.current);
            triggerNodeChanges(changes);
        }
        if (!areSetsEqual(prevSelectedEdgeIds, selectedEdgeIds.current)) {
            const changes = getSelectionChanges(edgeLookup, selectedEdgeIds.current);
            triggerEdgeChanges(changes);
        }
        store.setState({
            userSelectionRect: nextUserSelectRect,
            userSelectionActive: true,
            nodesSelectionActive: false,
        });
    }
    function autoPan() {
        if (!autoPanOnSelection || !containerBounds.current) {
            return;
        }
        const [x, y] = calcAutoPan(position.current, containerBounds.current, autoPanSpeed);
        panBy({ x, y }).then((panned) => {
            if (!selectionInProgress.current || !panned) {
                autoPanId.current = requestAnimationFrame(autoPan);
                return;
            }
            const { x: mx, y: my } = position.current;
            commitUserSelectionRect(mx, my);
            autoPanId.current = requestAnimationFrame(autoPan);
        });
    }
    const cleanupAutoPan = () => {
        cancelAnimationFrame(autoPanId.current);
        autoPanId.current = 0;
        autoPanStarted.current = false;
    };
    useEffect(() => {
        return () => cleanupAutoPan();
    }, []);
    const onPointerMove = (event) => {
        const { userSelectionRect, transform, resetSelectedElements } = store.getState();
        if (!containerBounds.current || !userSelectionRect) {
            return;
        }
        const { x: mouseX, y: mouseY } = getEventPosition(event.nativeEvent, containerBounds.current);
        position.current = { x: mouseX, y: mouseY };
        const screenStart = rendererPointToPoint({ x: userSelectionRect.startX, y: userSelectionRect.startY }, transform);
        if (!selectionInProgress.current) {
            const requiredDistance = selectionKeyPressed ? 0 : paneClickDistance;
            const distance = Math.hypot(mouseX - screenStart.x, mouseY - screenStart.y);
            if (distance <= requiredDistance) {
                return;
            }
            resetSelectedElements();
            onSelectionStart?.(event);
        }
        selectionInProgress.current = true;
        if (!autoPanStarted.current) {
            autoPan();
            autoPanStarted.current = true;
        }
        commitUserSelectionRect(mouseX, mouseY);
    };
    const onPointerUp = (event) => {
        if (!isSelectionEnabled) {
            if (event.target === container.current && store.getState().connection.inProgress) {
                connectionEndedOnPane.current = true;
            }
            return;
        }
        if (event.button !== 0) {
            return;
        }
        event.target?.releasePointerCapture?.(event.pointerId);
        /*
         * We only want to trigger click functions when in selection mode if
         * the user did not move the mouse.
         */
        if (!userSelectionActive && event.target === container.current && store.getState().userSelectionRect) {
            onClick?.(event);
        }
        store.setState({
            userSelectionActive: false,
            userSelectionRect: null,
        });
        if (selectionInProgress.current) {
            onSelectionEnd?.(event);
            store.setState({
                nodesSelectionActive: selectedNodeIds.current.size > 0,
            });
        }
        cleanupAutoPan();
    };
    const onPointerCancel = (event) => {
        event.target?.releasePointerCapture?.(event.pointerId);
        cleanupAutoPan();
    };
    const draggable = panOnDrag === true || (Array.isArray(panOnDrag) && panOnDrag.includes(0));
    return (jsxs("div", { className: cc(['react-flow__pane', { draggable, dragging, selection: isSelecting }]), onClick: isSelectionEnabled ? undefined : wrapHandler(onClick, container), onContextMenu: wrapHandler(onContextMenu, container), onWheel: wrapHandler(onWheel, container), onPointerEnter: isSelectionEnabled ? undefined : onPaneMouseEnter, onPointerMove: isSelectionEnabled ? onPointerMove : onPaneMouseMove, onPointerUp: onPointerUp, onPointerCancel: isSelectionEnabled ? onPointerCancel : undefined, onPointerDownCapture: isSelectionEnabled ? onPointerDownCapture : undefined, onClickCapture: isSelectionEnabled ? onClickCapture : undefined, onPointerLeave: onPaneMouseLeave, ref: container, style: containerStyle, children: [children, jsx(UserSelection, {})] }));
}

/*
 * this handler is called by
 * 1. the click handler when node is not draggable or selectNodesOnDrag = false
 * or
 * 2. the on drag start handler when node is draggable and selectNodesOnDrag = true
 */
function handleNodeClick({ id, store, unselect = false, nodeRef, }) {
    const { addSelectedNodes, unselectNodesAndEdges, multiSelectionActive, nodeLookup, onError } = store.getState();
    const node = nodeLookup.get(id);
    if (!node) {
        onError?.('012', errorMessages['error012'](id));
        return;
    }
    store.setState({ nodesSelectionActive: false });
    if (!node.selected) {
        addSelectedNodes([id]);
    }
    else if (unselect || (node.selected && multiSelectionActive)) {
        unselectNodesAndEdges({ nodes: [node], edges: [] });
        requestAnimationFrame(() => nodeRef?.current?.blur());
    }
}

/**
 * Hook for calling XYDrag helper from @xyflow/system.
 *
 * @internal
 */
function useDrag({ nodeRef, disabled = false, noDragClassName, handleSelector, nodeId, isSelectable, nodeClickDistance, }) {
    const store = useStoreApi();
    const [dragging, setDragging] = useState(false);
    const xyDrag = useRef();
    useEffect(() => {
        if (disabled) {
            return;
        }
        xyDrag.current = XYDrag({
            getStoreItems: () => store.getState(),
            onNodeMouseDown: (id) => {
                handleNodeClick({
                    id,
                    store,
                    nodeRef,
                });
            },
            onDragStart: () => {
                setDragging(true);
            },
            onDragStop: () => {
                setDragging(false);
            },
        });
        return () => {
            xyDrag.current?.destroy();
            xyDrag.current = undefined;
        };
    }, [disabled, store, nodeRef]);
    useEffect(() => {
        if (disabled || !nodeRef.current || !xyDrag.current) {
            return;
        }
        xyDrag.current.update({
            noDragClassName,
            handleSelector,
            domNode: nodeRef.current,
            isSelectable,
            nodeId,
            nodeClickDistance,
        });
    }, [noDragClassName, handleSelector, disabled, isSelectable, nodeRef, nodeId, nodeClickDistance]);
    return dragging;
}

const selectedAndDraggable = (nodesDraggable) => (n) => n.selected && (n.draggable || (nodesDraggable && typeof n.draggable === 'undefined'));
/**
 * Hook for updating node positions by passing a direction and factor
 *
 * @internal
 * @returns function for updating node positions
 */
function useMoveSelectedNodes() {
    const store = useStoreApi();
    const moveSelectedNodes = useCallback((params) => {
        const { nodeExtent, snapToGrid, snapGrid, nodesDraggable, onError, updateNodePositions, nodeLookup, nodeOrigin } = store.getState();
        const nodeUpdates = new Map();
        const isSelected = selectedAndDraggable(nodesDraggable);
        /*
         * by default a node moves 5px on each key press
         * if snap grid is enabled, we use that for the velocity
         */
        const xVelo = snapToGrid ? snapGrid[0] : 5;
        const yVelo = snapToGrid ? snapGrid[1] : 5;
        const xDiff = params.direction.x * xVelo * params.factor;
        const yDiff = params.direction.y * yVelo * params.factor;
        for (const [, node] of nodeLookup) {
            if (!isSelected(node)) {
                continue;
            }
            let nextPosition = {
                x: node.internals.positionAbsolute.x + xDiff,
                y: node.internals.positionAbsolute.y + yDiff,
            };
            if (snapToGrid) {
                nextPosition = snapPosition(nextPosition, snapGrid);
            }
            const { position, positionAbsolute } = calculateNodePosition({
                nodeId: node.id,
                nextPosition,
                nodeLookup,
                nodeExtent,
                nodeOrigin,
                onError,
            });
            node.position = position;
            node.internals.positionAbsolute = positionAbsolute;
            nodeUpdates.set(node.id, node);
        }
        updateNodePositions(nodeUpdates);
    }, []);
    return moveSelectedNodes;
}

const NodeIdContext = createContext(null);
const Provider = NodeIdContext.Provider;
NodeIdContext.Consumer;
/**
 * You can use this hook to get the id of the node it is used inside. It is useful
 * if you need the node's id deeper in the render tree but don't want to manually
 * drill down the id as a prop.
 *
 * @public
 * @returns The id for a node in the flow.
 *
 * @example
 *```jsx
 *import { useNodeId } from '@xyflow/react';
 *
 *export default function CustomNode() {
 *  return (
 *    <div>
 *      <span>This node has an id of </span>
 *      <NodeIdDisplay />
 *    </div>
 *  );
 *}
 *
 *function NodeIdDisplay() {
 *  const nodeId = useNodeId();
 *
 *  return <span>{nodeId}</span>;
 *}
 *```
 */
const useNodeId = () => {
    const nodeId = useContext(NodeIdContext);
    return nodeId;
};

const selector$f = (s) => ({
    connectOnClick: s.connectOnClick,
    noPanClassName: s.noPanClassName,
    rfId: s.rfId,
});
const HandleConfigContext = createContext(null);
/*
 * `connectOnClick`, `noPanClassName` and `rfId` are the same for every handle, so they are
 * shared through context from a single store subscription.
 */
function HandleConfigProvider({ children }) {
    const config = useStore(selector$f, shallow$1);
    return jsx(HandleConfigContext.Provider, { value: config, children: children });
}
function useHandleConfig() {
    const config = useContext(HandleConfigContext);
    if (!config) {
        throw new Error('useHandleConfig must be used within a HandleConfigProvider');
    }
    return config;
}

/*
 * While no connection is in progress every handle has this same state, so we return a
 * shared reference rather than allocating + shallow-comparing one per handle on every
 * store update. `isPossibleEndHandle` matches what the selector computes when idle.
 */
const idleConnectingState = {
    connectingFrom: false,
    connectingTo: false,
    clickConnecting: false,
    isPossibleEndHandle: true,
    connectionInProcess: false,
    clickConnectionInProcess: false,
    valid: false,
};
const connectingSelector = (nodeId, handleId, type) => (state) => {
    const { connectionClickStartHandle: clickHandle, connectionMode, connection } = state;
    const { fromHandle, toHandle, isValid } = connection;
    if (!fromHandle && !clickHandle) {
        return idleConnectingState;
    }
    const connectingTo = toHandle?.nodeId === nodeId && toHandle?.id === handleId && toHandle?.type === type;
    return {
        connectingFrom: fromHandle?.nodeId === nodeId && fromHandle?.id === handleId && fromHandle?.type === type,
        connectingTo,
        clickConnecting: clickHandle?.nodeId === nodeId && clickHandle?.id === handleId && clickHandle?.type === type,
        isPossibleEndHandle: connectionMode === ConnectionMode.Strict
            ? fromHandle?.type !== type
            : nodeId !== fromHandle?.nodeId || handleId !== fromHandle?.id,
        connectionInProcess: !!fromHandle,
        clickConnectionInProcess: !!clickHandle,
        valid: connectingTo && isValid,
    };
};
function HandleComponent({ type = 'source', position = Position.Top, isValidConnection, isConnectable = true, isConnectableStart = true, isConnectableEnd = true, id, onConnect, children, className, onMouseDown, onTouchStart, ...rest }, ref) {
    const handleId = id || null;
    const isTarget = type === 'target';
    const store = useStoreApi();
    const nodeId = useNodeId();
    const { connectOnClick, noPanClassName, rfId } = useHandleConfig();
    const { connectingFrom, connectingTo, clickConnecting, isPossibleEndHandle, connectionInProcess, clickConnectionInProcess, valid, } = useStore(connectingSelector(nodeId, handleId, type), shallow$1);
    if (!nodeId) {
        store.getState().onError?.('010', errorMessages['error010']());
    }
    const onConnectExtended = (params) => {
        const { defaultEdgeOptions, onConnect: onConnectAction, hasDefaultEdges } = store.getState();
        const edgeParams = {
            ...defaultEdgeOptions,
            ...params,
        };
        if (hasDefaultEdges) {
            const { edges, setEdges, onError } = store.getState();
            setEdges(addEdge(edgeParams, edges, { onError }));
        }
        onConnectAction?.(edgeParams);
        onConnect?.(edgeParams);
    };
    const onPointerDown = (event) => {
        if (!nodeId) {
            return;
        }
        const isMouseTriggered = isMouseEvent(event.nativeEvent);
        if (isConnectableStart &&
            ((isMouseTriggered && event.button === 0) || !isMouseTriggered)) {
            const currentStore = store.getState();
            XYHandle.onPointerDown(event.nativeEvent, {
                handleDomNode: event.currentTarget,
                autoPanOnConnect: currentStore.autoPanOnConnect,
                connectionMode: currentStore.connectionMode,
                connectionRadius: currentStore.connectionRadius,
                domNode: currentStore.domNode,
                nodeLookup: currentStore.nodeLookup,
                lib: currentStore.lib,
                isTarget,
                handleId,
                nodeId,
                flowId: currentStore.rfId,
                panBy: currentStore.panBy,
                cancelConnection: currentStore.cancelConnection,
                onConnectStart: currentStore.onConnectStart,
                onConnectEnd: (...args) => store.getState().onConnectEnd?.(...args),
                updateConnection: currentStore.updateConnection,
                onConnect: onConnectExtended,
                isValidConnection: isValidConnection || ((...args) => store.getState().isValidConnection?.(...args) ?? true),
                getTransform: () => store.getState().transform,
                getFromHandle: () => store.getState().connection.fromHandle,
                autoPanSpeed: currentStore.autoPanSpeed,
                dragThreshold: currentStore.connectionDragThreshold,
            });
        }
        if (isMouseTriggered) {
            onMouseDown?.(event);
        }
        else {
            onTouchStart?.(event);
        }
    };
    const onClick = (event) => {
        const { onClickConnectStart, onClickConnectEnd, connectionClickStartHandle, connectionMode, isValidConnection: isValidConnectionStore, lib, rfId: flowId, nodeLookup, connection: connectionState, } = store.getState();
        if (!nodeId || (!connectionClickStartHandle && !isConnectableStart)) {
            return;
        }
        if (!connectionClickStartHandle) {
            onClickConnectStart?.(event.nativeEvent, { nodeId, handleId, handleType: type });
            store.setState({ connectionClickStartHandle: { nodeId, type, id: handleId } });
            return;
        }
        const doc = getHostForElement(event.target);
        const isValidConnectionHandler = isValidConnection || isValidConnectionStore;
        const { connection, isValid } = XYHandle.isValid(event.nativeEvent, {
            handle: {
                nodeId,
                id: handleId,
                type,
            },
            connectionMode,
            fromNodeId: connectionClickStartHandle.nodeId,
            fromHandleId: connectionClickStartHandle.id || null,
            fromType: connectionClickStartHandle.type,
            isValidConnection: isValidConnectionHandler,
            flowId,
            doc,
            lib,
            nodeLookup,
        });
        if (isValid && connection) {
            onConnectExtended(connection);
        }
        const connectionClone = structuredClone(connectionState);
        delete connectionClone.inProgress;
        connectionClone.toPosition = connectionClone.toHandle ? connectionClone.toHandle.position : null;
        onClickConnectEnd?.(event, connectionClone);
        store.setState({ connectionClickStartHandle: null });
    };
    return (jsx("div", { "data-handleid": handleId, "data-nodeid": nodeId, "data-handlepos": position, "data-id": `${rfId}-${nodeId}-${handleId}-${type}`, className: cc([
            'react-flow__handle',
            `react-flow__handle-${position}`,
            'nodrag',
            noPanClassName,
            className,
            {
                source: !isTarget,
                target: isTarget,
                connectable: isConnectable,
                connectablestart: isConnectableStart,
                connectableend: isConnectableEnd,
                clickconnecting: clickConnecting,
                connectingfrom: connectingFrom,
                connectingto: connectingTo,
                valid,
                /*
                 * shows where you can start a connection from
                 * and where you can end it while connecting
                 */
                connectionindicator: isConnectable &&
                    (!connectionInProcess || isPossibleEndHandle) &&
                    (connectionInProcess || clickConnectionInProcess ? isConnectableEnd : isConnectableStart),
            },
        ]), onMouseDown: onPointerDown, onTouchStart: onPointerDown, onClick: connectOnClick ? onClick : undefined, ref: ref, ...rest, children: children }));
}
/**
 * The `<Handle />` component is used in your [custom nodes](/learn/customization/custom-nodes)
 * to define connection points.
 *
 *@public
 *
 *@example
 *
 *```jsx
 *import { Handle, Position } from '@xyflow/react';
 *
 *export function CustomNode({ data }) {
 *  return (
 *    <>
 *      <div style={{ padding: '10px 20px' }}>
 *        {data.label}
 *      </div>
 *
 *      <Handle type="target" position={Position.Left} />
 *      <Handle type="source" position={Position.Right} />
 *    </>
 *  );
 *};
 *```
 */
const Handle = memo(fixedForwardRef(HandleComponent));

function InputNode({ data, isConnectable, sourcePosition = Position.Bottom }) {
    return (jsxs(Fragment, { children: [data?.label, jsx(Handle, { type: "source", position: sourcePosition, isConnectable: isConnectable })] }));
}

function DefaultNode({ data, isConnectable, targetPosition = Position.Top, sourcePosition = Position.Bottom, }) {
    return (jsxs(Fragment, { children: [jsx(Handle, { type: "target", position: targetPosition, isConnectable: isConnectable }), data?.label, jsx(Handle, { type: "source", position: sourcePosition, isConnectable: isConnectable })] }));
}

function GroupNode() {
    return null;
}

function OutputNode({ data, isConnectable, targetPosition = Position.Top }) {
    return (jsxs(Fragment, { children: [jsx(Handle, { type: "target", position: targetPosition, isConnectable: isConnectable }), data?.label] }));
}

const arrowKeyDiffs = {
    ArrowUp: { x: 0, y: -1 },
    ArrowDown: { x: 0, y: 1 },
    ArrowLeft: { x: -1, y: 0 },
    ArrowRight: { x: 1, y: 0 },
};
const builtinNodeTypes = {
    input: InputNode,
    default: DefaultNode,
    output: OutputNode,
    group: GroupNode,
};
function getNodeInlineStyleDimensions(node) {
    if (node.internals.handleBounds === undefined) {
        return {
            width: node.width ?? node.initialWidth ?? node.style?.width,
            height: node.height ?? node.initialHeight ?? node.style?.height,
        };
    }
    return {
        width: node.width ?? node.style?.width,
        height: node.height ?? node.style?.height,
    };
}

const selector$e = (s) => {
    const { width, height, x, y } = getInternalNodesBounds(s.nodeLookup, {
        filter: (node) => !!node.selected,
    });
    return {
        width: isNumeric(width) ? width : null,
        height: isNumeric(height) ? height : null,
        userSelectionActive: s.userSelectionActive,
        transformString: `translate(${s.transform[0]}px,${s.transform[1]}px) scale(${s.transform[2]}) translate(${x}px,${y}px)`,
    };
};
function NodesSelection({ onSelectionContextMenu, noPanClassName, disableKeyboardA11y, }) {
    const store = useStoreApi();
    const { width, height, transformString, userSelectionActive } = useStore(selector$e, shallow$1);
    const moveSelectedNodes = useMoveSelectedNodes();
    const nodeRef = useRef(null);
    useEffect(() => {
        if (!disableKeyboardA11y) {
            nodeRef.current?.focus({
                preventScroll: true,
            });
        }
    }, [disableKeyboardA11y]);
    const shouldRender = !userSelectionActive && width !== null && height !== null;
    useDrag({
        nodeRef,
        disabled: !shouldRender,
    });
    if (!shouldRender) {
        return null;
    }
    const onContextMenu = onSelectionContextMenu
        ? (event) => {
            const selectedNodes = store.getState().nodes.filter((n) => n.selected);
            onSelectionContextMenu(event, selectedNodes);
        }
        : undefined;
    const onKeyDown = (event) => {
        if (Object.prototype.hasOwnProperty.call(arrowKeyDiffs, event.key)) {
            event.preventDefault();
            moveSelectedNodes({
                direction: arrowKeyDiffs[event.key],
                factor: event.shiftKey ? 4 : 1,
            });
        }
    };
    return (jsx("div", { className: cc(['react-flow__nodesselection', 'react-flow__container', noPanClassName]), style: {
            transform: transformString,
        }, children: jsx("div", { ref: nodeRef, className: "react-flow__nodesselection-rect", onContextMenu: onContextMenu, tabIndex: disableKeyboardA11y ? undefined : -1, onKeyDown: disableKeyboardA11y ? undefined : onKeyDown, style: {
                width,
                height,
            } }) }));
}

const win = typeof window !== 'undefined' ? window : undefined;
const selector$d = (s) => {
    return { nodesSelectionActive: s.nodesSelectionActive, userSelectionActive: s.userSelectionActive };
};
function FlowRendererComponent({ children, onPaneClick, onPaneMouseEnter, onPaneMouseMove, onPaneMouseLeave, onPaneContextMenu, onPaneScroll, paneClickDistance, deleteKeyCode, selectionKeyCode, selectionOnDrag, selectionMode, onSelectionStart, onSelectionEnd, multiSelectionKeyCode, panActivationKeyCode, zoomActivationKeyCode, elementsSelectable, zoomOnScroll, zoomOnPinch, panOnScroll: _panOnScroll, panOnScrollSpeed, panOnScrollMode, zoomOnDoubleClick, panOnDrag: _panOnDrag, autoPanOnSelection, defaultViewport, translateExtent, minZoom, maxZoom, preventScrolling, onSelectionContextMenu, noWheelClassName, noPanClassName, disableKeyboardA11y, onViewportChange, isControlledViewport, }) {
    const { nodesSelectionActive, userSelectionActive } = useStore(selector$d, shallow$1);
    const selectionKeyPressed = useKeyPress(selectionKeyCode, { target: win });
    const panActivationKeyPressed = useKeyPress(panActivationKeyCode, { target: win });
    const panOnDrag = panActivationKeyPressed || _panOnDrag;
    const panOnScroll = panActivationKeyPressed || _panOnScroll;
    const _selectionOnDrag = selectionOnDrag && panOnDrag !== true;
    const isSelecting = selectionKeyPressed || userSelectionActive || _selectionOnDrag;
    useGlobalKeyHandler({ deleteKeyCode, multiSelectionKeyCode });
    return (jsx(ZoomPane, { onPaneContextMenu: onPaneContextMenu, elementsSelectable: elementsSelectable, zoomOnScroll: zoomOnScroll, zoomOnPinch: zoomOnPinch, panOnScroll: panOnScroll, panActivationKeyPressed: panActivationKeyPressed, panOnScrollSpeed: panOnScrollSpeed, panOnScrollMode: panOnScrollMode, zoomOnDoubleClick: zoomOnDoubleClick, panOnDrag: !selectionKeyPressed && panOnDrag, defaultViewport: defaultViewport, translateExtent: translateExtent, minZoom: minZoom, maxZoom: maxZoom, zoomActivationKeyCode: zoomActivationKeyCode, preventScrolling: preventScrolling, noWheelClassName: noWheelClassName, noPanClassName: noPanClassName, onViewportChange: onViewportChange, isControlledViewport: isControlledViewport, paneClickDistance: paneClickDistance, selectionOnDrag: _selectionOnDrag, children: jsxs(Pane, { onSelectionStart: onSelectionStart, onSelectionEnd: onSelectionEnd, onPaneClick: onPaneClick, onPaneMouseEnter: onPaneMouseEnter, onPaneMouseMove: onPaneMouseMove, onPaneMouseLeave: onPaneMouseLeave, onPaneContextMenu: onPaneContextMenu, onPaneScroll: onPaneScroll, panOnDrag: panOnDrag, autoPanOnSelection: autoPanOnSelection, isSelecting: !!isSelecting, selectionMode: selectionMode, selectionKeyPressed: selectionKeyPressed, paneClickDistance: paneClickDistance, selectionOnDrag: _selectionOnDrag, children: [children, nodesSelectionActive && (jsx(NodesSelection, { onSelectionContextMenu: onSelectionContextMenu, noPanClassName: noPanClassName, disableKeyboardA11y: disableKeyboardA11y }))] }) }));
}
FlowRendererComponent.displayName = 'FlowRenderer';
const FlowRenderer = memo(FlowRendererComponent);

const selector$c = (onlyRenderVisible) => (s) => {
    return onlyRenderVisible
        ? getNodesInside(s.nodeLookup, { x: 0, y: 0, width: s.width, height: s.height }, s.transform, true).map((node) => node.id)
        : Array.from(s.nodeLookup.keys());
};
/**
 * Hook for getting the visible node ids from the store.
 *
 * @internal
 * @param onlyRenderVisible
 * @returns array with visible node ids
 */
function useVisibleNodeIds(onlyRenderVisible) {
    const nodeIds = useStore(useCallback(selector$c(onlyRenderVisible), [onlyRenderVisible]), shallow$1);
    return nodeIds;
}

const selector$b = (s) => s.updateNodeInternals;
function useResizeObserver() {
    const updateNodeInternals = useStore(selector$b);
    const [resizeObserver] = useState(() => {
        if (typeof ResizeObserver === 'undefined') {
            return null;
        }
        return new ResizeObserver((entries) => {
            const updates = new Map();
            entries.forEach((entry) => {
                const id = entry.target.getAttribute('data-id');
                updates.set(id, {
                    id,
                    nodeElement: entry.target,
                    force: true,
                });
            });
            updateNodeInternals(updates);
        });
    });
    useEffect(() => {
        return () => {
            resizeObserver?.disconnect();
        };
    }, [resizeObserver]);
    return resizeObserver;
}

/**
 * Hook to handle the resize observation + internal updates for the passed node.
 *
 * @internal
 * @returns nodeRef - reference to the node element
 */
function useNodeObserver({ node, nodeType, hasDimensions, resizeObserver, }) {
    const store = useStoreApi();
    const nodeRef = useRef(null);
    const observedNode = useRef(null);
    const prevSourcePosition = useRef(node.sourcePosition);
    const prevTargetPosition = useRef(node.targetPosition);
    const prevType = useRef(nodeType);
    const isInitialized = hasDimensions && !!node.internals.handleBounds;
    useEffect(() => {
        if (nodeRef.current && !node.hidden && (!isInitialized || observedNode.current !== nodeRef.current)) {
            if (observedNode.current) {
                resizeObserver?.unobserve(observedNode.current);
            }
            resizeObserver?.observe(nodeRef.current);
            observedNode.current = nodeRef.current;
        }
    }, [isInitialized, node.hidden]);
    useEffect(() => {
        return () => {
            if (observedNode.current) {
                resizeObserver?.unobserve(observedNode.current);
                observedNode.current = null;
            }
        };
    }, []);
    useEffect(() => {
        if (nodeRef.current) {
            /*
             * when the user programmatically changes the source or handle position, we need to update the internals
             * to make sure the edges are updated correctly
             */
            const typeChanged = prevType.current !== nodeType;
            const sourcePosChanged = prevSourcePosition.current !== node.sourcePosition;
            const targetPosChanged = prevTargetPosition.current !== node.targetPosition;
            if (typeChanged || sourcePosChanged || targetPosChanged) {
                prevType.current = nodeType;
                prevSourcePosition.current = node.sourcePosition;
                prevTargetPosition.current = node.targetPosition;
                store
                    .getState()
                    .updateNodeInternals(new Map([[node.id, { id: node.id, nodeElement: nodeRef.current, force: true }]]));
            }
        }
    }, [node.id, nodeType, node.sourcePosition, node.targetPosition]);
    return nodeRef;
}

function NodeWrapper({ id, onClick, onMouseEnter, onMouseMove, onMouseLeave, onContextMenu, onDoubleClick, nodesDraggable, elementsSelectable, nodesConnectable, nodesFocusable, resizeObserver, noDragClassName, noPanClassName, disableKeyboardA11y, rfId, nodeTypes, nodeClickDistance, onError, }) {
    const { node, internals, isParent } = useStore((s) => {
        const node = s.nodeLookup.get(id);
        const isParent = s.parentLookup.has(id);
        return {
            node,
            internals: node.internals,
            isParent,
        };
    }, shallow$1);
    let nodeType = node.type || 'default';
    let NodeComponent = nodeTypes?.[nodeType] || builtinNodeTypes[nodeType];
    if (NodeComponent === undefined) {
        onError?.('003', errorMessages['error003'](nodeType));
        nodeType = 'default';
        NodeComponent = nodeTypes?.['default'] || builtinNodeTypes.default;
    }
    const isDraggable = !!(node.draggable || (nodesDraggable && typeof node.draggable === 'undefined'));
    const isSelectable = !!(node.selectable || (elementsSelectable && typeof node.selectable === 'undefined'));
    const isConnectable = !!(node.connectable || (nodesConnectable && typeof node.connectable === 'undefined'));
    const isFocusable = !!(node.focusable || (nodesFocusable && typeof node.focusable === 'undefined'));
    const store = useStoreApi();
    const hasDimensions = nodeHasDimensions(node);
    const nodeRef = useNodeObserver({ node, nodeType, hasDimensions, resizeObserver });
    const dragging = useDrag({
        nodeRef,
        disabled: node.hidden || !isDraggable,
        noDragClassName,
        handleSelector: node.dragHandle,
        nodeId: id,
        isSelectable,
        nodeClickDistance,
    });
    const moveSelectedNodes = useMoveSelectedNodes();
    if (node.hidden) {
        return null;
    }
    const nodeDimensions = getNodeDimensions(node);
    const inlineDimensions = getNodeInlineStyleDimensions(node);
    const hasPointerEvents = isSelectable || isDraggable || onClick || onMouseEnter || onMouseMove || onMouseLeave;
    const onMouseEnterHandler = onMouseEnter
        ? (event) => onMouseEnter(event, { ...internals.userNode })
        : undefined;
    const onMouseMoveHandler = onMouseMove
        ? (event) => onMouseMove(event, { ...internals.userNode })
        : undefined;
    const onMouseLeaveHandler = onMouseLeave
        ? (event) => onMouseLeave(event, { ...internals.userNode })
        : undefined;
    const onContextMenuHandler = onContextMenu
        ? (event) => onContextMenu(event, { ...internals.userNode })
        : undefined;
    const onDoubleClickHandler = onDoubleClick
        ? (event) => onDoubleClick(event, { ...internals.userNode })
        : undefined;
    const onSelectNodeHandler = (event) => {
        const { selectNodesOnDrag, nodeDragThreshold } = store.getState();
        if (isSelectable && (!selectNodesOnDrag || !isDraggable || nodeDragThreshold > 0)) {
            /*
             * this handler gets called by XYDrag on drag start when selectNodesOnDrag=true
             * here we only need to call it when selectNodesOnDrag=false
             */
            handleNodeClick({
                id,
                store,
                nodeRef,
            });
        }
        if (onClick) {
            onClick(event, { ...internals.userNode });
        }
    };
    const onKeyDown = (event) => {
        if (isInputDOMNode(event.nativeEvent) || disableKeyboardA11y) {
            return;
        }
        if (elementSelectionKeys.includes(event.key) && isSelectable) {
            const unselect = event.key === 'Escape';
            handleNodeClick({
                id,
                store,
                unselect,
                nodeRef,
            });
        }
        else if (isDraggable && node.selected && Object.prototype.hasOwnProperty.call(arrowKeyDiffs, event.key)) {
            // prevent default scrolling behavior on arrow key press when node is moved
            event.preventDefault();
            const { ariaLabelConfig } = store.getState();
            store.setState({
                ariaLiveMessage: ariaLabelConfig['node.a11yDescription.ariaLiveMessage']({
                    direction: event.key.replace('Arrow', '').toLowerCase(),
                    x: ~~internals.positionAbsolute.x,
                    y: ~~internals.positionAbsolute.y,
                }),
            });
            moveSelectedNodes({
                direction: arrowKeyDiffs[event.key],
                factor: event.shiftKey ? 4 : 1,
            });
        }
    };
    const onFocus = () => {
        if (disableKeyboardA11y || !nodeRef.current?.matches(':focus-visible')) {
            return;
        }
        const { transform, width, height, autoPanOnNodeFocus, setCenter } = store.getState();
        if (!autoPanOnNodeFocus) {
            return;
        }
        const withinViewport = getNodesInside(new Map([[id, node]]), { x: 0, y: 0, width, height }, transform, true).length > 0;
        if (!withinViewport) {
            setCenter(node.position.x + nodeDimensions.width / 2, node.position.y + nodeDimensions.height / 2, {
                zoom: transform[2],
            });
        }
    };
    return (jsx("div", { className: cc([
            'react-flow__node',
            `react-flow__node-${nodeType}`,
            {
                // this is overwritable by passing `nopan` as a class name
                [noPanClassName]: isDraggable,
            },
            node.className,
            {
                selected: node.selected,
                selectable: isSelectable,
                parent: isParent,
                draggable: isDraggable,
                dragging,
            },
        ]), ref: nodeRef, style: {
            zIndex: internals.z,
            transform: `translate(${internals.positionAbsolute.x}px,${internals.positionAbsolute.y}px)`,
            pointerEvents: hasPointerEvents ? 'all' : 'none',
            visibility: hasDimensions ? 'visible' : 'hidden',
            ...node.style,
            ...inlineDimensions,
        }, "data-id": id, "data-testid": `rf__node-${id}`, onMouseEnter: onMouseEnterHandler, onMouseMove: onMouseMoveHandler, onMouseLeave: onMouseLeaveHandler, onContextMenu: onContextMenuHandler, onClick: onSelectNodeHandler, onDoubleClick: onDoubleClickHandler, onKeyDown: isFocusable ? onKeyDown : undefined, tabIndex: isFocusable ? 0 : undefined, onFocus: isFocusable ? onFocus : undefined, role: node.ariaRole ?? (isFocusable ? 'group' : undefined), "aria-roledescription": "node", "aria-describedby": disableKeyboardA11y ? undefined : `${ARIA_NODE_DESC_KEY}-${rfId}`, "aria-label": node.ariaLabel, ...node.domAttributes, children: jsx(Provider, { value: id, children: jsx(NodeComponent, { id: id, data: node.data, type: nodeType, positionAbsoluteX: internals.positionAbsolute.x, positionAbsoluteY: internals.positionAbsolute.y, selected: node.selected ?? false, selectable: isSelectable, draggable: isDraggable, deletable: node.deletable ?? true, isConnectable: isConnectable, sourcePosition: node.sourcePosition, targetPosition: node.targetPosition, dragging: dragging, dragHandle: node.dragHandle, zIndex: internals.z, parentId: node.parentId, ...nodeDimensions }) }) }));
}
var NodeWrapper$1 = memo(NodeWrapper);

const selector$a = (s) => ({
    nodesConnectable: s.nodesConnectable,
    nodesFocusable: s.nodesFocusable,
    elementsSelectable: s.elementsSelectable,
    onError: s.onError,
});
function NodeRendererComponent(props) {
    const { nodesConnectable, nodesFocusable, elementsSelectable, onError } = useStore(selector$a, shallow$1);
    const nodeIds = useVisibleNodeIds(props.onlyRenderVisibleElements);
    const resizeObserver = useResizeObserver();
    return (jsx("div", { className: "react-flow__nodes", style: containerStyle, children: nodeIds.map((nodeId) => {
            return (
            /*
             * The split of responsibilities between NodeRenderer and
             * NodeComponentWrapper may appear weird. However, it’s designed to
             * minimize the cost of updates when individual nodes change.
             *
             * For example, when you’re dragging a single node, that node gets
             * updated multiple times per second. If `NodeRenderer` were to update
             * every time, it would have to re-run the `nodes.map()` loop every
             * time. This gets pricey with hundreds of nodes, especially if every
             * loop cycle does more than just rendering a JSX element!
             *
             * As a result of this choice, we took the following implementation
             * decisions:
             * - NodeRenderer subscribes *only* to node IDs – and therefore
             *   rerender *only* when visible nodes are added or removed.
             * - NodeRenderer performs all operations the result of which can be
             *   shared between nodes (such as creating the `ResizeObserver`
             *   instance, or subscribing to `selector`). This means extra prop
             *   drilling into `NodeComponentWrapper`, but it means we need to run
             *   these operations only once – instead of once per node.
             * - Any operations that you’d normally write inside `nodes.map` are
             *   moved into `NodeComponentWrapper`. This ensures they are
             *   memorized – so if `NodeRenderer` *has* to rerender, it only
             *   needs to regenerate the list of nodes, nothing else.
             */
            jsx(NodeWrapper$1, { id: nodeId, nodeTypes: props.nodeTypes, nodeExtent: props.nodeExtent, onClick: props.onNodeClick, onMouseEnter: props.onNodeMouseEnter, onMouseMove: props.onNodeMouseMove, onMouseLeave: props.onNodeMouseLeave, onContextMenu: props.onNodeContextMenu, onDoubleClick: props.onNodeDoubleClick, noDragClassName: props.noDragClassName, noPanClassName: props.noPanClassName, rfId: props.rfId, disableKeyboardA11y: props.disableKeyboardA11y, resizeObserver: resizeObserver, nodesDraggable: props.nodesDraggable ?? true, nodesConnectable: nodesConnectable, nodesFocusable: nodesFocusable, elementsSelectable: elementsSelectable, nodeClickDistance: props.nodeClickDistance, onError: onError }, nodeId));
        }) }));
}
NodeRendererComponent.displayName = 'NodeRenderer';
const NodeRenderer = memo(NodeRendererComponent);

/**
 * Hook for getting the visible edge ids from the store.
 *
 * @internal
 * @param onlyRenderVisible
 * @returns array with visible edge ids
 */
function useVisibleEdgeIds(onlyRenderVisible) {
    const edgeIds = useStore(useCallback((s) => {
        if (!onlyRenderVisible) {
            return s.edges.map((edge) => edge.id);
        }
        const visibleEdgeIds = [];
        if (s.width && s.height) {
            for (const edge of s.edges) {
                const sourceNode = s.nodeLookup.get(edge.source);
                const targetNode = s.nodeLookup.get(edge.target);
                if (sourceNode &&
                    targetNode &&
                    isEdgeVisible({
                        sourceNode,
                        targetNode,
                        width: s.width,
                        height: s.height,
                        transform: s.transform,
                    })) {
                    visibleEdgeIds.push(edge.id);
                }
            }
        }
        return visibleEdgeIds;
    }, [onlyRenderVisible]), shallow$1);
    return edgeIds;
}

const ArrowSymbol = ({ color = 'none', strokeWidth = 1 }) => {
    const style = {
        strokeWidth,
        ...(color && { stroke: color }),
    };
    return (jsx("polyline", { className: "arrow", style: style, strokeLinecap: "round", fill: "none", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4" }));
};
const ArrowClosedSymbol = ({ color = 'none', strokeWidth = 1 }) => {
    const style = {
        strokeWidth,
        ...(color && { stroke: color, fill: color }),
    };
    return (jsx("polyline", { className: "arrowclosed", style: style, strokeLinecap: "round", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4 -5,-4" }));
};
const MarkerSymbols = {
    [MarkerType.Arrow]: ArrowSymbol,
    [MarkerType.ArrowClosed]: ArrowClosedSymbol,
};
function useMarkerSymbol(type) {
    const store = useStoreApi();
    const symbol = useMemo(() => {
        const symbolExists = Object.prototype.hasOwnProperty.call(MarkerSymbols, type);
        if (!symbolExists) {
            store.getState().onError?.('009', errorMessages['error009'](type));
            return null;
        }
        return MarkerSymbols[type];
    }, [type]);
    return symbol;
}

const Marker = ({ id, type, color, width = 12.5, height = 12.5, markerUnits = 'strokeWidth', strokeWidth, orient = 'auto-start-reverse', }) => {
    const Symbol = useMarkerSymbol(type);
    if (!Symbol) {
        return null;
    }
    return (jsx("marker", { className: "react-flow__arrowhead", id: id, markerWidth: `${width}`, markerHeight: `${height}`, viewBox: "-10 -10 20 20", markerUnits: markerUnits, orient: orient, refX: "0", refY: "0", children: jsx(Symbol, { color: color, strokeWidth: strokeWidth }) }));
};
/*
 * when you have multiple flows on a page and you hide the first one, the other ones have no markers anymore
 * when they do have markers with the same ids. To prevent this the user can pass a unique id to the react flow wrapper
 * that we can then use for creating our unique marker ids
 */
const MarkerDefinitions = ({ defaultColor, rfId }) => {
    const edges = useStore((s) => s.edges);
    const defaultEdgeOptions = useStore((s) => s.defaultEdgeOptions);
    const markers = useMemo(() => {
        const markers = createMarkerIds(edges, {
            id: rfId,
            defaultColor,
            defaultMarkerStart: defaultEdgeOptions?.markerStart,
            defaultMarkerEnd: defaultEdgeOptions?.markerEnd,
        });
        return markers;
    }, [edges, defaultEdgeOptions, rfId, defaultColor]);
    if (!markers.length) {
        return null;
    }
    return (jsx("svg", { className: "react-flow__marker", "aria-hidden": "true", children: jsx("defs", { children: markers.map((marker) => (jsx(Marker, { id: marker.id, type: marker.type, color: marker.color, width: marker.width, height: marker.height, markerUnits: marker.markerUnits, strokeWidth: marker.strokeWidth, orient: marker.orient }, marker.id))) }) }));
};
MarkerDefinitions.displayName = 'MarkerDefinitions';
var MarkerDefinitions$1 = memo(MarkerDefinitions);

function EdgeTextComponent({ x, y, label, labelStyle, labelShowBg = true, labelBgStyle, labelBgPadding = [2, 4], labelBgBorderRadius = 2, children, className, ...rest }) {
    const [edgeTextBbox, setEdgeTextBbox] = useState({ x: 1, y: 0, width: 0, height: 0 });
    const edgeTextClasses = cc(['react-flow__edge-textwrapper', className]);
    const edgeTextRef = useRef(null);
    useEffect(() => {
        if (edgeTextRef.current) {
            const textBbox = edgeTextRef.current.getBBox();
            setEdgeTextBbox({
                x: textBbox.x,
                y: textBbox.y,
                width: textBbox.width,
                height: textBbox.height,
            });
        }
    }, [label]);
    if (!label) {
        return null;
    }
    return (jsxs("g", { transform: `translate(${x - edgeTextBbox.width / 2} ${y - edgeTextBbox.height / 2})`, className: edgeTextClasses, visibility: edgeTextBbox.width ? 'visible' : 'hidden', ...rest, children: [labelShowBg && (jsx("rect", { width: edgeTextBbox.width + 2 * labelBgPadding[0], x: -labelBgPadding[0], y: -labelBgPadding[1], height: edgeTextBbox.height + 2 * labelBgPadding[1], className: "react-flow__edge-textbg", style: labelBgStyle, rx: labelBgBorderRadius, ry: labelBgBorderRadius })), jsx("text", { className: "react-flow__edge-text", y: edgeTextBbox.height / 2, dy: "0.3em", ref: edgeTextRef, style: labelStyle, children: label }), children] }));
}
EdgeTextComponent.displayName = 'EdgeText';
/**
 * You can use the `<EdgeText />` component as a helper component to display text
 * within your custom edges.
 *
 * @public
 *
 * @example
 * ```jsx
 * import { EdgeText } from '@xyflow/react';
 *
 * export function CustomEdgeLabel({ label }) {
 *   return (
 *     <EdgeText
 *       x={100}
 *       y={100}
 *       label={label}
 *       labelStyle={{ fill: 'white' }}
 *       labelShowBg
 *       labelBgStyle={{ fill: 'red' }}
 *       labelBgPadding={[2, 4]}
 *       labelBgBorderRadius={2}
 *     />
 *   );
 * }
 *```
 */
const EdgeText = memo(EdgeTextComponent);

/**
 * The `<BaseEdge />` component gets used internally for all the edges. It can be
 * used inside a custom edge and handles the invisible helper edge and the edge label
 * for you.
 *
 * @public
 * @example
 * ```jsx
 *import { BaseEdge } from '@xyflow/react';
 *
 *export function CustomEdge({ sourceX, sourceY, targetX, targetY, ...props }) {
 *  const [edgePath] = getStraightPath({
 *    sourceX,
 *    sourceY,
 *    targetX,
 *    targetY,
 *  });
 *
 *  return <BaseEdge path={edgePath} {...props} />;
 *}
 *```
 *
 * @remarks If you want to use an edge marker with the [`<BaseEdge />`](/api-reference/components/base-edge) component,
 * you can pass the `markerStart` or `markerEnd` props passed to your custom edge
 * through to the [`<BaseEdge />`](/api-reference/components/base-edge) component.
 * You can see all the props passed to a custom edge by looking at the [`EdgeProps`](/api-reference/types/edge-props) type.
 */
function BaseEdge({ path, labelX, labelY, label, labelStyle, labelShowBg, labelBgStyle, labelBgPadding, labelBgBorderRadius, interactionWidth = 20, ...props }) {
    return (jsxs(Fragment, { children: [jsx("path", { ...props, d: path, fill: "none", className: cc(['react-flow__edge-path', props.className]) }), interactionWidth ? (jsx("path", { d: path, fill: "none", strokeOpacity: 0, strokeWidth: interactionWidth, className: "react-flow__edge-interaction" })) : null, label && isNumeric(labelX) && isNumeric(labelY) ? (jsx(EdgeText, { x: labelX, y: labelY, label: label, labelStyle: labelStyle, labelShowBg: labelShowBg, labelBgStyle: labelBgStyle, labelBgPadding: labelBgPadding, labelBgBorderRadius: labelBgBorderRadius })) : null] }));
}

function getControl({ pos, x1, y1, x2, y2 }) {
    if (pos === Position.Left || pos === Position.Right) {
        return [0.5 * (x1 + x2), y1];
    }
    return [x1, 0.5 * (y1 + y2)];
}
/**
 * The `getSimpleBezierPath` util returns everything you need to render a simple
 * bezier edge between two nodes.
 * @public
 * @returns
 * - `path`: the path to use in an SVG `<path>` element.
 * - `labelX`: the `x` position you can use to render a label for this edge.
 * - `labelY`: the `y` position you can use to render a label for this edge.
 * - `offsetX`: the absolute difference between the source `x` position and the `x` position of the
 * middle of this path.
 * - `offsetY`: the absolute difference between the source `y` position and the `y` position of the
 * middle of this path.
 */
function getSimpleBezierPath({ sourceX, sourceY, sourcePosition = Position.Bottom, targetX, targetY, targetPosition = Position.Top, }) {
    const [sourceControlX, sourceControlY] = getControl({
        pos: sourcePosition,
        x1: sourceX,
        y1: sourceY,
        x2: targetX,
        y2: targetY,
    });
    const [targetControlX, targetControlY] = getControl({
        pos: targetPosition,
        x1: targetX,
        y1: targetY,
        x2: sourceX,
        y2: sourceY,
    });
    const [labelX, labelY, offsetX, offsetY] = getBezierEdgeCenter({
        sourceX,
        sourceY,
        targetX,
        targetY,
        sourceControlX,
        sourceControlY,
        targetControlX,
        targetControlY,
    });
    return [
        `M${sourceX},${sourceY} C${sourceControlX},${sourceControlY} ${targetControlX},${targetControlY} ${targetX},${targetY}`,
        labelX,
        labelY,
        offsetX,
        offsetY,
    ];
}
function createSimpleBezierEdge(params) {
    // eslint-disable-next-line react/display-name
    return memo(({ id, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, label, labelStyle, labelShowBg, labelBgStyle, labelBgPadding, labelBgBorderRadius, style, markerEnd, markerStart, interactionWidth, }) => {
        const [path, labelX, labelY] = getSimpleBezierPath({
            sourceX,
            sourceY,
            sourcePosition,
            targetX,
            targetY,
            targetPosition,
        });
        const _id = params.isInternal ? undefined : id;
        return (jsx(BaseEdge, { id: _id, path: path, labelX: labelX, labelY: labelY, label: label, labelStyle: labelStyle, labelShowBg: labelShowBg, labelBgStyle: labelBgStyle, labelBgPadding: labelBgPadding, labelBgBorderRadius: labelBgBorderRadius, style: style, markerEnd: markerEnd, markerStart: markerStart, interactionWidth: interactionWidth }));
    });
}
const SimpleBezierEdge = createSimpleBezierEdge({ isInternal: false });
const SimpleBezierEdgeInternal = createSimpleBezierEdge({ isInternal: true });
SimpleBezierEdge.displayName = 'SimpleBezierEdge';
SimpleBezierEdgeInternal.displayName = 'SimpleBezierEdgeInternal';

function createSmoothStepEdge(params) {
    // eslint-disable-next-line react/display-name
    return memo(({ id, sourceX, sourceY, targetX, targetY, label, labelStyle, labelShowBg, labelBgStyle, labelBgPadding, labelBgBorderRadius, style, sourcePosition = Position.Bottom, targetPosition = Position.Top, markerEnd, markerStart, pathOptions, interactionWidth, }) => {
        const [path, labelX, labelY] = getSmoothStepPath({
            sourceX,
            sourceY,
            sourcePosition,
            targetX,
            targetY,
            targetPosition,
            borderRadius: pathOptions?.borderRadius,
            offset: pathOptions?.offset,
            stepPosition: pathOptions?.stepPosition,
        });
        const _id = params.isInternal ? undefined : id;
        return (jsx(BaseEdge, { id: _id, path: path, labelX: labelX, labelY: labelY, label: label, labelStyle: labelStyle, labelShowBg: labelShowBg, labelBgStyle: labelBgStyle, labelBgPadding: labelBgPadding, labelBgBorderRadius: labelBgBorderRadius, style: style, markerEnd: markerEnd, markerStart: markerStart, interactionWidth: interactionWidth }));
    });
}
/**
 * Component that can be used inside a custom edge to render a smooth step edge.
 *
 * @public
 * @example
 *
 * ```tsx
 * import { SmoothStepEdge } from '@xyflow/react';
 *
 * function CustomEdge({ sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition }) {
 *   return (
 *     <SmoothStepEdge
 *       sourceX={sourceX}
 *       sourceY={sourceY}
 *       targetX={targetX}
 *       targetY={targetY}
 *       sourcePosition={sourcePosition}
 *       targetPosition={targetPosition}
 *     />
 *   );
 * }
 * ```
 */
const SmoothStepEdge = createSmoothStepEdge({ isInternal: false });
/**
 * @internal
 */
const SmoothStepEdgeInternal = createSmoothStepEdge({ isInternal: true });
SmoothStepEdge.displayName = 'SmoothStepEdge';
SmoothStepEdgeInternal.displayName = 'SmoothStepEdgeInternal';

function createStepEdge(params) {
    // eslint-disable-next-line react/display-name
    return memo(({ id, ...props }) => {
        const _id = params.isInternal ? undefined : id;
        return (jsx(SmoothStepEdge, { ...props, id: _id, pathOptions: useMemo(() => ({ borderRadius: 0, offset: props.pathOptions?.offset }), [props.pathOptions?.offset]) }));
    });
}
/**
 * Component that can be used inside a custom edge to render a step edge.
 *
 * @public
 * @example
 *
 * ```tsx
 * import { StepEdge } from '@xyflow/react';
 *
 * function CustomEdge({ sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition }) {
 *   return (
 *     <StepEdge
 *       sourceX={sourceX}
 *       sourceY={sourceY}
 *       targetX={targetX}
 *       targetY={targetY}
 *       sourcePosition={sourcePosition}
 *       targetPosition={targetPosition}
 *     />
 *   );
 * }
 * ```
 */
const StepEdge = createStepEdge({ isInternal: false });
/**
 * @internal
 */
const StepEdgeInternal = createStepEdge({ isInternal: true });
StepEdge.displayName = 'StepEdge';
StepEdgeInternal.displayName = 'StepEdgeInternal';

function createStraightEdge(params) {
    // eslint-disable-next-line react/display-name
    return memo(({ id, sourceX, sourceY, targetX, targetY, label, labelStyle, labelShowBg, labelBgStyle, labelBgPadding, labelBgBorderRadius, style, markerEnd, markerStart, interactionWidth, }) => {
        const [path, labelX, labelY] = getStraightPath({ sourceX, sourceY, targetX, targetY });
        const _id = params.isInternal ? undefined : id;
        return (jsx(BaseEdge, { id: _id, path: path, labelX: labelX, labelY: labelY, label: label, labelStyle: labelStyle, labelShowBg: labelShowBg, labelBgStyle: labelBgStyle, labelBgPadding: labelBgPadding, labelBgBorderRadius: labelBgBorderRadius, style: style, markerEnd: markerEnd, markerStart: markerStart, interactionWidth: interactionWidth }));
    });
}
/**
 * Component that can be used inside a custom edge to render a straight line.
 *
 * @public
 * @example
 *
 * ```tsx
 * import { StraightEdge } from '@xyflow/react';
 *
 * function CustomEdge({ sourceX, sourceY, targetX, targetY }) {
 *   return (
 *     <StraightEdge
 *       sourceX={sourceX}
 *       sourceY={sourceY}
 *       targetX={targetX}
 *       targetY={targetY}
 *     />
 *   );
 * }
 * ```
 */
const StraightEdge = createStraightEdge({ isInternal: false });
/**
 * @internal
 */
const StraightEdgeInternal = createStraightEdge({ isInternal: true });
StraightEdge.displayName = 'StraightEdge';
StraightEdgeInternal.displayName = 'StraightEdgeInternal';

function createBezierEdge(params) {
    // eslint-disable-next-line react/display-name
    return memo(({ id, sourceX, sourceY, targetX, targetY, sourcePosition = Position.Bottom, targetPosition = Position.Top, label, labelStyle, labelShowBg, labelBgStyle, labelBgPadding, labelBgBorderRadius, style, markerEnd, markerStart, pathOptions, interactionWidth, }) => {
        const [path, labelX, labelY] = getBezierPath({
            sourceX,
            sourceY,
            sourcePosition,
            targetX,
            targetY,
            targetPosition,
            curvature: pathOptions?.curvature,
        });
        const _id = params.isInternal ? undefined : id;
        return (jsx(BaseEdge, { id: _id, path: path, labelX: labelX, labelY: labelY, label: label, labelStyle: labelStyle, labelShowBg: labelShowBg, labelBgStyle: labelBgStyle, labelBgPadding: labelBgPadding, labelBgBorderRadius: labelBgBorderRadius, style: style, markerEnd: markerEnd, markerStart: markerStart, interactionWidth: interactionWidth }));
    });
}
/**
 * Component that can be used inside a custom edge to render a bezier curve.
 *
 * @public
 * @example
 *
 * ```tsx
 * import { BezierEdge } from '@xyflow/react';
 *
 * function CustomEdge({ sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition }) {
 *   return (
 *     <BezierEdge
 *       sourceX={sourceX}
 *       sourceY={sourceY}
 *       targetX={targetX}
 *       targetY={targetY}
 *       sourcePosition={sourcePosition}
 *       targetPosition={targetPosition}
 *     />
 *   );
 * }
 * ```
 */
const BezierEdge = createBezierEdge({ isInternal: false });
/**
 * @internal
 */
const BezierEdgeInternal = createBezierEdge({ isInternal: true });
BezierEdge.displayName = 'BezierEdge';
BezierEdgeInternal.displayName = 'BezierEdgeInternal';

const builtinEdgeTypes = {
    default: BezierEdgeInternal,
    straight: StraightEdgeInternal,
    step: StepEdgeInternal,
    smoothstep: SmoothStepEdgeInternal,
    simplebezier: SimpleBezierEdgeInternal,
};
const nullPosition = {
    sourceX: null,
    sourceY: null,
    targetX: null,
    targetY: null,
    sourcePosition: null,
    targetPosition: null,
    zIndex: undefined,
};

const shiftX = (x, shift, position) => {
    if (position === Position.Left)
        return x - shift;
    if (position === Position.Right)
        return x + shift;
    return x;
};
const shiftY = (y, shift, position) => {
    if (position === Position.Top)
        return y - shift;
    if (position === Position.Bottom)
        return y + shift;
    return y;
};
const EdgeUpdaterClassName = 'react-flow__edgeupdater';
/**
 * @internal
 */
function EdgeAnchor({ position, centerX, centerY, radius = 10, onMouseDown, onMouseEnter, onMouseOut, type, }) {
    return (jsx("circle", { onMouseDown: onMouseDown, onMouseEnter: onMouseEnter, onMouseOut: onMouseOut, className: cc([EdgeUpdaterClassName, `${EdgeUpdaterClassName}-${type}`]), cx: shiftX(centerX, radius, position), cy: shiftY(centerY, radius, position), r: radius, stroke: "transparent", fill: "transparent" }));
}

function EdgeUpdateAnchors({ isReconnectable, reconnectRadius, edge, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, onReconnect, onReconnectStart, onReconnectEnd, setReconnecting, setUpdateHover, }) {
    const store = useStoreApi();
    const handleEdgeUpdater = (event, oppositeHandle) => {
        // avoid triggering edge updater if mouse btn is not left
        if (event.button !== 0) {
            return;
        }
        const { autoPanOnConnect, domNode, connectionMode, connectionRadius, lib, onConnectStart, cancelConnection, nodeLookup, rfId: flowId, panBy, updateConnection, } = store.getState();
        const isTarget = oppositeHandle.type === 'target';
        const _onReconnectEnd = (evt, connectionState) => {
            setReconnecting(false);
            onReconnectEnd?.(evt, edge, oppositeHandle.type, connectionState);
        };
        const onConnectEdge = (connection) => onReconnect?.(edge, connection);
        const _onConnectStart = (_event, params) => {
            setReconnecting(true);
            onReconnectStart?.(event, edge, oppositeHandle.type);
            onConnectStart?.(_event, params);
        };
        XYHandle.onPointerDown(event.nativeEvent, {
            autoPanOnConnect,
            connectionMode,
            connectionRadius,
            domNode,
            handleId: oppositeHandle.id,
            nodeId: oppositeHandle.nodeId,
            nodeLookup,
            isTarget,
            edgeUpdaterType: oppositeHandle.type,
            lib,
            flowId,
            cancelConnection,
            panBy,
            isValidConnection: (...args) => store.getState().isValidConnection?.(...args) ?? true,
            onConnect: onConnectEdge,
            onConnectStart: _onConnectStart,
            onConnectEnd: (...args) => store.getState().onConnectEnd?.(...args),
            onReconnectEnd: _onReconnectEnd,
            updateConnection,
            getTransform: () => store.getState().transform,
            getFromHandle: () => store.getState().connection.fromHandle,
            dragThreshold: store.getState().connectionDragThreshold,
            handleDomNode: event.currentTarget,
        });
    };
    const onReconnectSourceMouseDown = (event) => handleEdgeUpdater(event, { nodeId: edge.target, id: edge.targetHandle ?? null, type: 'target' });
    const onReconnectTargetMouseDown = (event) => handleEdgeUpdater(event, { nodeId: edge.source, id: edge.sourceHandle ?? null, type: 'source' });
    const onReconnectMouseEnter = () => setUpdateHover(true);
    const onReconnectMouseOut = () => setUpdateHover(false);
    return (jsxs(Fragment, { children: [(isReconnectable === true || isReconnectable === 'source') && (jsx(EdgeAnchor, { position: sourcePosition, centerX: sourceX, centerY: sourceY, radius: reconnectRadius, onMouseDown: onReconnectSourceMouseDown, onMouseEnter: onReconnectMouseEnter, onMouseOut: onReconnectMouseOut, type: "source" })), (isReconnectable === true || isReconnectable === 'target') && (jsx(EdgeAnchor, { position: targetPosition, centerX: targetX, centerY: targetY, radius: reconnectRadius, onMouseDown: onReconnectTargetMouseDown, onMouseEnter: onReconnectMouseEnter, onMouseOut: onReconnectMouseOut, type: "target" }))] }));
}

function EdgeWrapper({ id, edgesFocusable, edgesReconnectable, elementsSelectable, onClick, onDoubleClick, onContextMenu, onMouseEnter, onMouseMove, onMouseLeave, reconnectRadius, onReconnect, onReconnectStart, onReconnectEnd, rfId, edgeTypes, noPanClassName, onError, disableKeyboardA11y, }) {
    let edge = useStore((s) => s.edgeLookup.get(id));
    const defaultEdgeOptions = useStore((s) => s.defaultEdgeOptions);
    edge = defaultEdgeOptions ? { ...defaultEdgeOptions, ...edge } : edge;
    let edgeType = edge.type || 'default';
    let EdgeComponent = edgeTypes?.[edgeType] || builtinEdgeTypes[edgeType];
    if (EdgeComponent === undefined) {
        onError?.('011', errorMessages['error011'](edgeType));
        edgeType = 'default';
        EdgeComponent = edgeTypes?.['default'] || builtinEdgeTypes.default;
    }
    const isFocusable = !!(edge.focusable || (edgesFocusable && typeof edge.focusable === 'undefined'));
    const isReconnectable = typeof onReconnect !== 'undefined' &&
        (edge.reconnectable || (edgesReconnectable && typeof edge.reconnectable === 'undefined'));
    const isSelectable = !!(edge.selectable || (elementsSelectable && typeof edge.selectable === 'undefined'));
    const edgeRef = useRef(null);
    const [updateHover, setUpdateHover] = useState(false);
    const [reconnecting, setReconnecting] = useState(false);
    const store = useStoreApi();
    const { zIndex = edge.zIndex, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, } = useStore(useCallback((store) => {
        const sourceNode = store.nodeLookup.get(edge.source);
        const targetNode = store.nodeLookup.get(edge.target);
        if (!sourceNode || !targetNode) {
            return nullPosition;
        }
        const edgePosition = getEdgePosition({
            id,
            sourceNode,
            targetNode,
            sourceHandle: edge.sourceHandle || null,
            targetHandle: edge.targetHandle || null,
            connectionMode: store.connectionMode,
            onError,
        });
        const zIndex = getElevatedEdgeZIndex({
            selected: edge.selected,
            zIndex: edge.zIndex,
            sourceNode,
            targetNode,
            elevateOnSelect: store.elevateEdgesOnSelect,
            zIndexMode: store.zIndexMode,
        });
        return {
            ...(edgePosition || nullPosition),
            zIndex,
        };
    }, [edge.source, edge.target, edge.sourceHandle, edge.targetHandle, edge.selected, edge.zIndex, onError]), shallow$1);
    const markerStartUrl = useMemo(() => (edge.markerStart ? `url('#${getMarkerId(edge.markerStart, rfId)}')` : undefined), [edge.markerStart, rfId]);
    const markerEndUrl = useMemo(() => (edge.markerEnd ? `url('#${getMarkerId(edge.markerEnd, rfId)}')` : undefined), [edge.markerEnd, rfId]);
    if (edge.hidden || sourceX === null || sourceY === null || targetX === null || targetY === null) {
        return null;
    }
    const onEdgeClick = (event) => {
        const { addSelectedEdges, unselectNodesAndEdges, multiSelectionActive } = store.getState();
        if (isSelectable) {
            store.setState({ nodesSelectionActive: false });
            if (edge.selected && multiSelectionActive) {
                unselectNodesAndEdges({ nodes: [], edges: [edge] });
                edgeRef.current?.blur();
            }
            else {
                addSelectedEdges([id]);
            }
        }
        if (onClick) {
            onClick(event, edge);
        }
    };
    const onEdgeDoubleClick = onDoubleClick
        ? (event) => {
            onDoubleClick(event, { ...edge });
        }
        : undefined;
    const onEdgeContextMenu = onContextMenu
        ? (event) => {
            onContextMenu(event, { ...edge });
        }
        : undefined;
    const onEdgeMouseEnter = onMouseEnter
        ? (event) => {
            onMouseEnter(event, { ...edge });
        }
        : undefined;
    const onEdgeMouseMove = onMouseMove
        ? (event) => {
            onMouseMove(event, { ...edge });
        }
        : undefined;
    const onEdgeMouseLeave = onMouseLeave
        ? (event) => {
            onMouseLeave(event, { ...edge });
        }
        : undefined;
    const onKeyDown = (event) => {
        if (!disableKeyboardA11y && elementSelectionKeys.includes(event.key) && isSelectable) {
            const { unselectNodesAndEdges, addSelectedEdges } = store.getState();
            const unselect = event.key === 'Escape';
            if (unselect) {
                edgeRef.current?.blur();
                unselectNodesAndEdges({ edges: [edge] });
            }
            else {
                addSelectedEdges([id]);
            }
        }
    };
    return (jsx("svg", { style: { zIndex }, children: jsxs("g", { className: cc([
                'react-flow__edge',
                `react-flow__edge-${edgeType}`,
                edge.className,
                noPanClassName,
                {
                    selected: edge.selected,
                    animated: edge.animated,
                    inactive: !isSelectable && !onClick,
                    updating: updateHover,
                    selectable: isSelectable,
                },
            ]), onClick: onEdgeClick, onDoubleClick: onEdgeDoubleClick, onContextMenu: onEdgeContextMenu, onMouseEnter: onEdgeMouseEnter, onMouseMove: onEdgeMouseMove, onMouseLeave: onEdgeMouseLeave, onKeyDown: isFocusable ? onKeyDown : undefined, tabIndex: isFocusable ? 0 : undefined, role: edge.ariaRole ?? (isFocusable ? 'group' : 'img'), "aria-roledescription": "edge", "data-id": id, "data-testid": `rf__edge-${id}`, "aria-label": edge.ariaLabel === null ? undefined : edge.ariaLabel || `Edge from ${edge.source} to ${edge.target}`, "aria-describedby": isFocusable ? `${ARIA_EDGE_DESC_KEY}-${rfId}` : undefined, ref: edgeRef, ...edge.domAttributes, children: [!reconnecting && (jsx(EdgeComponent, { id: id, source: edge.source, target: edge.target, type: edge.type, selected: edge.selected, animated: edge.animated, selectable: isSelectable, deletable: edge.deletable ?? true, label: edge.label, labelStyle: edge.labelStyle, labelShowBg: edge.labelShowBg, labelBgStyle: edge.labelBgStyle, labelBgPadding: edge.labelBgPadding, labelBgBorderRadius: edge.labelBgBorderRadius, sourceX: sourceX, sourceY: sourceY, targetX: targetX, targetY: targetY, sourcePosition: sourcePosition, targetPosition: targetPosition, data: edge.data, style: edge.style, sourceHandleId: edge.sourceHandle, targetHandleId: edge.targetHandle, markerStart: markerStartUrl, markerEnd: markerEndUrl, pathOptions: 'pathOptions' in edge ? edge.pathOptions : undefined, interactionWidth: edge.interactionWidth })), isReconnectable && (jsx(EdgeUpdateAnchors, { edge: edge, isReconnectable: isReconnectable, reconnectRadius: reconnectRadius, onReconnect: onReconnect, onReconnectStart: onReconnectStart, onReconnectEnd: onReconnectEnd, sourceX: sourceX, sourceY: sourceY, targetX: targetX, targetY: targetY, sourcePosition: sourcePosition, targetPosition: targetPosition, setUpdateHover: setUpdateHover, setReconnecting: setReconnecting }))] }) }));
}
var EdgeWrapper$1 = memo(EdgeWrapper);

const selector$9 = (s) => ({
    edgesFocusable: s.edgesFocusable,
    edgesReconnectable: s.edgesReconnectable,
    elementsSelectable: s.elementsSelectable,
    connectionMode: s.connectionMode,
    onError: s.onError,
});
function EdgeRendererComponent({ defaultMarkerColor, onlyRenderVisibleElements, rfId, edgeTypes, noPanClassName, onReconnect, onEdgeContextMenu, onEdgeMouseEnter, onEdgeMouseMove, onEdgeMouseLeave, onEdgeClick, reconnectRadius, onEdgeDoubleClick, onReconnectStart, onReconnectEnd, disableKeyboardA11y, }) {
    const { edgesFocusable, edgesReconnectable, elementsSelectable, onError } = useStore(selector$9, shallow$1);
    const edgeIds = useVisibleEdgeIds(onlyRenderVisibleElements);
    return (jsxs("div", { className: "react-flow__edges", children: [jsx(MarkerDefinitions$1, { defaultColor: defaultMarkerColor, rfId: rfId }), edgeIds.map((id) => {
                return (jsx(EdgeWrapper$1, { id: id, edgesFocusable: edgesFocusable, edgesReconnectable: edgesReconnectable, elementsSelectable: elementsSelectable, noPanClassName: noPanClassName, onReconnect: onReconnect, onContextMenu: onEdgeContextMenu, onMouseEnter: onEdgeMouseEnter, onMouseMove: onEdgeMouseMove, onMouseLeave: onEdgeMouseLeave, onClick: onEdgeClick, reconnectRadius: reconnectRadius, onDoubleClick: onEdgeDoubleClick, onReconnectStart: onReconnectStart, onReconnectEnd: onReconnectEnd, rfId: rfId, onError: onError, edgeTypes: edgeTypes, disableKeyboardA11y: disableKeyboardA11y }, id));
            })] }));
}
EdgeRendererComponent.displayName = 'EdgeRenderer';
const EdgeRenderer = memo(EdgeRendererComponent);

const toTransformString = (transform) => `translate(${transform[0]}px,${transform[1]}px) scale(${transform[2]})`;
function Viewport({ children }) {
    const store = useStoreApi();
    const viewportRef = useRef(null);
    // seed the transform for first paint and SSR without subscribing, so we don't re-render on pan/zoom
    const [initialTransform] = useState(() => store.getState().transform);
    // transform changes every pan/zoom frame, so write it to the DOM directly to keep React out of the hot path
    useIsomorphicLayoutEffect(() => {
        let prevTransform = null;
        const applyTransform = () => {
            const transform = store.getState().transform;
            // store.subscribe fires on every update, so only touch the DOM when x, y or zoom actually changed
            if (prevTransform &&
                transform[0] === prevTransform[0] &&
                transform[1] === prevTransform[1] &&
                transform[2] === prevTransform[2]) {
                return;
            }
            prevTransform = transform;
            if (viewportRef.current) {
                viewportRef.current.style.transform = toTransformString(transform);
            }
        };
        applyTransform();
        return store.subscribe(applyTransform);
    }, [store]);
    return (jsx("div", { ref: viewportRef, className: "react-flow__viewport xyflow__viewport react-flow__container", style: { transform: toTransformString(initialTransform) }, children: children }));
}

/**
 * Hook for calling onInit handler.
 *
 * @internal
 */
function useOnInitHandler(onInit) {
    const rfInstance = useReactFlow();
    const isInitialized = useRef(false);
    useEffect(() => {
        if (!isInitialized.current && rfInstance.viewportInitialized && onInit) {
            setTimeout(() => onInit(rfInstance), 1);
            isInitialized.current = true;
        }
    }, [onInit, rfInstance.viewportInitialized]);
}

const selector$8 = (state) => state.panZoom?.syncViewport;
/**
 * Hook for syncing the viewport with the panzoom instance.
 *
 * @internal
 * @param viewport
 */
function useViewportSync(viewport) {
    const syncViewport = useStore(selector$8);
    const store = useStoreApi();
    useEffect(() => {
        if (viewport) {
            syncViewport?.(viewport);
            store.setState({ transform: [viewport.x, viewport.y, viewport.zoom] });
        }
    }, [viewport, syncViewport]);
    return null;
}

function storeSelector$1(s) {
    return s.connection.inProgress
        ? { ...s.connection, to: pointToRendererPoint(s.connection.to, s.transform) }
        : { ...s.connection };
}
function getSelector(connectionSelector) {
    return storeSelector$1;
}
/**
 * The `useConnection` hook returns the current connection when there is an active
 * connection interaction. If no connection interaction is active, it returns null
 * for every property. A typical use case for this hook is to colorize handles
 * based on a certain condition (e.g. if the connection is valid or not).
 *
 * @public
 * @param connectionSelector - An optional selector function used to extract a slice of the
 * `ConnectionState` data. Using a selector can prevent component re-renders where data you don't
 * otherwise care about might change. If a selector is not provided, the entire `ConnectionState`
 * object is returned unchanged.
 * @example
 *
 * ```tsx
 *import { useConnection } from '@xyflow/react';
 *
 *function App() {
 *  const connection = useConnection();
 *
 *  return (
 *    <div> {connection ? `Someone is trying to make a connection from ${connection.fromNode} to this one.` : 'There are currently no incoming connections!'}
 *
 *   </div>
 *   );
 * }
 * ```
 *
 * @returns ConnectionState
 */
function useConnection(connectionSelector) {
    const combinedSelector = getSelector();
    return useStore(combinedSelector, shallow$1);
}

const selector$7 = (s) => ({
    nodesConnectable: s.nodesConnectable,
    isValid: s.connection.isValid,
    inProgress: s.connection.inProgress,
    width: s.width,
    height: s.height,
});
function ConnectionLineWrapper({ containerStyle, style, type, component, }) {
    const { nodesConnectable, width, height, isValid, inProgress } = useStore(selector$7, shallow$1);
    const renderConnection = !!(width && nodesConnectable && inProgress);
    if (!renderConnection) {
        return null;
    }
    return (jsx("svg", { style: containerStyle, width: width, height: height, className: "react-flow__connectionline react-flow__container", children: jsx("g", { className: cc(['react-flow__connection', getConnectionStatus(isValid)]), children: jsx(ConnectionLine, { style: style, type: type, CustomComponent: component, isValid: isValid }) }) }));
}
const ConnectionLine = ({ style, type = ConnectionLineType.Bezier, CustomComponent, isValid, }) => {
    const { inProgress, from, fromNode, fromHandle, fromPosition, to, toNode, toHandle, toPosition, pointer } = useConnection();
    if (!inProgress) {
        return;
    }
    if (CustomComponent) {
        return (jsx(CustomComponent, { connectionLineType: type, connectionLineStyle: style, fromNode: fromNode, fromHandle: fromHandle, fromX: from.x, fromY: from.y, toX: to.x, toY: to.y, fromPosition: fromPosition, toPosition: toPosition, connectionStatus: getConnectionStatus(isValid), toNode: toNode, toHandle: toHandle, pointer: pointer }));
    }
    let path = '';
    const pathParams = {
        sourceX: from.x,
        sourceY: from.y,
        sourcePosition: fromPosition,
        targetX: to.x,
        targetY: to.y,
        targetPosition: toPosition,
    };
    switch (type) {
        case ConnectionLineType.Bezier:
            [path] = getBezierPath(pathParams);
            break;
        case ConnectionLineType.SimpleBezier:
            [path] = getSimpleBezierPath(pathParams);
            break;
        case ConnectionLineType.Step:
            [path] = getSmoothStepPath({
                ...pathParams,
                borderRadius: 0,
            });
            break;
        case ConnectionLineType.SmoothStep:
            [path] = getSmoothStepPath(pathParams);
            break;
        default:
            [path] = getStraightPath(pathParams);
    }
    return jsx("path", { d: path, fill: "none", className: "react-flow__connection-path", style: style });
};
ConnectionLine.displayName = 'ConnectionLine';

const emptyTypes = {};
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function useNodeOrEdgeTypesWarning(nodeOrEdgeTypes = emptyTypes) {
    useRef(nodeOrEdgeTypes);
    useStoreApi();
    useEffect(() => {
    }, [nodeOrEdgeTypes]);
}

function useStylesLoadedWarning() {
    useStoreApi();
    useRef(false);
    useEffect(() => {
    }, []);
}

function GraphViewComponent({ nodeTypes, edgeTypes, onInit, onNodeClick, onEdgeClick, onNodeDoubleClick, onEdgeDoubleClick, onNodeMouseEnter, onNodeMouseMove, onNodeMouseLeave, onNodeContextMenu, onSelectionContextMenu, onSelectionStart, onSelectionEnd, connectionLineType, connectionLineStyle, connectionLineComponent, connectionLineContainerStyle, selectionKeyCode, selectionOnDrag, selectionMode, multiSelectionKeyCode, panActivationKeyCode, zoomActivationKeyCode, deleteKeyCode, onlyRenderVisibleElements, elementsSelectable, defaultViewport, translateExtent, minZoom, maxZoom, preventScrolling, defaultMarkerColor, zoomOnScroll, zoomOnPinch, panOnScroll, panOnScrollSpeed, panOnScrollMode, zoomOnDoubleClick, panOnDrag, autoPanOnSelection, onPaneClick, onPaneMouseEnter, onPaneMouseMove, onPaneMouseLeave, onPaneScroll, onPaneContextMenu, paneClickDistance, nodeClickDistance, onEdgeContextMenu, onEdgeMouseEnter, onEdgeMouseMove, onEdgeMouseLeave, reconnectRadius, onReconnect, onReconnectStart, onReconnectEnd, noDragClassName, noWheelClassName, noPanClassName, disableKeyboardA11y, nodeExtent, rfId, viewport, onViewportChange, nodesDraggable, }) {
    useNodeOrEdgeTypesWarning(nodeTypes);
    useNodeOrEdgeTypesWarning(edgeTypes);
    useStylesLoadedWarning();
    useOnInitHandler(onInit);
    useViewportSync(viewport);
    return (jsx(FlowRenderer, { onPaneClick: onPaneClick, onPaneMouseEnter: onPaneMouseEnter, onPaneMouseMove: onPaneMouseMove, onPaneMouseLeave: onPaneMouseLeave, onPaneContextMenu: onPaneContextMenu, onPaneScroll: onPaneScroll, paneClickDistance: paneClickDistance, deleteKeyCode: deleteKeyCode, selectionKeyCode: selectionKeyCode, selectionOnDrag: selectionOnDrag, selectionMode: selectionMode, onSelectionStart: onSelectionStart, onSelectionEnd: onSelectionEnd, multiSelectionKeyCode: multiSelectionKeyCode, panActivationKeyCode: panActivationKeyCode, zoomActivationKeyCode: zoomActivationKeyCode, elementsSelectable: elementsSelectable, zoomOnScroll: zoomOnScroll, zoomOnPinch: zoomOnPinch, zoomOnDoubleClick: zoomOnDoubleClick, panOnScroll: panOnScroll, panOnScrollSpeed: panOnScrollSpeed, panOnScrollMode: panOnScrollMode, panOnDrag: panOnDrag, autoPanOnSelection: autoPanOnSelection, defaultViewport: defaultViewport, translateExtent: translateExtent, minZoom: minZoom, maxZoom: maxZoom, onSelectionContextMenu: onSelectionContextMenu, preventScrolling: preventScrolling, noDragClassName: noDragClassName, noWheelClassName: noWheelClassName, noPanClassName: noPanClassName, disableKeyboardA11y: disableKeyboardA11y, onViewportChange: onViewportChange, isControlledViewport: !!viewport, children: jsxs(Viewport, { children: [jsx(EdgeRenderer, { edgeTypes: edgeTypes, onEdgeClick: onEdgeClick, onEdgeDoubleClick: onEdgeDoubleClick, onReconnect: onReconnect, onReconnectStart: onReconnectStart, onReconnectEnd: onReconnectEnd, onlyRenderVisibleElements: onlyRenderVisibleElements, onEdgeContextMenu: onEdgeContextMenu, onEdgeMouseEnter: onEdgeMouseEnter, onEdgeMouseMove: onEdgeMouseMove, onEdgeMouseLeave: onEdgeMouseLeave, reconnectRadius: reconnectRadius, defaultMarkerColor: defaultMarkerColor, noPanClassName: noPanClassName, disableKeyboardA11y: disableKeyboardA11y, rfId: rfId }), jsx(ConnectionLineWrapper, { style: connectionLineStyle, type: connectionLineType, component: connectionLineComponent, containerStyle: connectionLineContainerStyle }), jsx("div", { className: "react-flow__edgelabel-renderer" }), jsx(NodeRenderer, { nodeTypes: nodeTypes, onNodeClick: onNodeClick, onNodeDoubleClick: onNodeDoubleClick, onNodeMouseEnter: onNodeMouseEnter, onNodeMouseMove: onNodeMouseMove, onNodeMouseLeave: onNodeMouseLeave, onNodeContextMenu: onNodeContextMenu, nodeClickDistance: nodeClickDistance, onlyRenderVisibleElements: onlyRenderVisibleElements, noPanClassName: noPanClassName, noDragClassName: noDragClassName, disableKeyboardA11y: disableKeyboardA11y, nodeExtent: nodeExtent, rfId: rfId, nodesDraggable: nodesDraggable }), jsx("div", { className: "react-flow__viewport-portal" })] }) }));
}
GraphViewComponent.displayName = 'GraphView';
const GraphView = memo(GraphViewComponent);

const devWarn = createDevWarn();
const getInitialState = ({ nodes, edges, defaultNodes, defaultEdges, width, height, fitView, fitViewOptions, minZoom = 0.5, maxZoom = 2, nodeOrigin, nodeExtent, zIndexMode = 'basic', } = {}) => {
    const nodeLookup = new Map();
    const parentLookup = new Map();
    const connectionLookup = new Map();
    const edgeLookup = new Map();
    const storeEdges = defaultEdges ?? edges ?? [];
    const storeNodes = defaultNodes ?? nodes ?? [];
    const storeNodeOrigin = nodeOrigin ?? [0, 0];
    const storeNodeExtent = nodeExtent ?? infiniteExtent;
    updateConnectionLookup(connectionLookup, edgeLookup, storeEdges);
    const { nodesInitialized } = adoptUserNodes(storeNodes, nodeLookup, parentLookup, {
        nodeOrigin: storeNodeOrigin,
        nodeExtent: storeNodeExtent,
        zIndexMode,
    });
    let transform = [0, 0, 1];
    if (fitView && width && height) {
        const bounds = getInternalNodesBounds(nodeLookup, {
            filter: (node) => !!((node.width || node.initialWidth) && (node.height || node.initialHeight)),
        });
        const { x, y, zoom } = getViewportForBounds(bounds, width, height, minZoom, maxZoom, fitViewOptions?.padding ?? 0.1);
        transform = [x, y, zoom];
    }
    return {
        rfId: '1',
        width: width ?? 0,
        height: height ?? 0,
        transform,
        nodes: storeNodes,
        nodesInitialized,
        nodeLookup,
        parentLookup,
        edges: storeEdges,
        edgeLookup,
        connectionLookup,
        onNodesChange: null,
        onEdgesChange: null,
        hasDefaultNodes: defaultNodes !== undefined,
        hasDefaultEdges: defaultEdges !== undefined,
        panZoom: null,
        minZoom,
        maxZoom,
        translateExtent: infiniteExtent,
        nodeExtent: storeNodeExtent,
        nodesSelectionActive: false,
        userSelectionActive: false,
        userSelectionRect: null,
        connectionMode: ConnectionMode.Strict,
        domNode: null,
        paneDragging: false,
        noPanClassName: 'nopan',
        nodeOrigin: storeNodeOrigin,
        nodeDragThreshold: 1,
        connectionDragThreshold: 1,
        snapGrid: [15, 15],
        snapToGrid: false,
        nodesDraggable: true,
        nodesConnectable: true,
        nodesFocusable: true,
        edgesFocusable: true,
        edgesReconnectable: true,
        elementsSelectable: true,
        elevateNodesOnSelect: true,
        elevateEdgesOnSelect: true,
        selectNodesOnDrag: true,
        multiSelectionActive: false,
        fitViewQueued: fitView ?? false,
        fitViewOptions,
        fitViewResolver: null,
        connection: { ...initialConnection },
        connectionClickStartHandle: null,
        connectOnClick: true,
        ariaLiveMessage: '',
        autoPanOnConnect: true,
        autoPanOnNodeDrag: true,
        autoPanOnNodeFocus: true,
        autoPanSpeed: 15,
        connectionRadius: 20,
        onError: devWarn,
        isValidConnection: undefined,
        onSelectionChangeHandlers: [],
        lib: 'react',
        debug: false,
        ariaLabelConfig: defaultAriaLabelConfig,
        zIndexMode,
        defaultEdgeOptions: undefined,
        onNodesChangeMiddlewareMap: new Map(),
        onEdgesChangeMiddlewareMap: new Map(),
        onNodesDelete: undefined,
        onEdgesDelete: undefined,
        onDelete: undefined,
        onBeforeDelete: undefined,
        onViewportChangeStart: undefined,
        onViewportChange: undefined,
        onViewportChangeEnd: undefined,
        onNodeDragStart: undefined,
        onNodeDrag: undefined,
        onNodeDragStop: undefined,
        onSelectionDragStart: undefined,
        onSelectionDrag: undefined,
        onSelectionDragStop: undefined,
        onMoveStart: undefined,
        onMove: undefined,
        onMoveEnd: undefined,
        onConnect: undefined,
        onConnectStart: undefined,
        onConnectEnd: undefined,
        onClickConnectStart: undefined,
        onClickConnectEnd: undefined,
    };
};

const createStore = ({ nodes, edges, defaultNodes, defaultEdges, width, height, fitView, fitViewOptions, minZoom, maxZoom, nodeOrigin, nodeExtent, zIndexMode, }) => createWithEqualityFn((set, get) => {
    async function resolveFitView() {
        const { nodeLookup, panZoom, fitViewOptions, fitViewResolver, width, height, minZoom, maxZoom } = get();
        if (!panZoom) {
            return;
        }
        await fitViewport({
            nodes: nodeLookup,
            width,
            height,
            panZoom,
            minZoom,
            maxZoom,
        }, fitViewOptions);
        fitViewResolver?.resolve(true);
        /**
         * wait for the fitViewport to resolve before deleting the resolver,
         * we want to reuse the old resolver if the user calls fitView again in the mean time
         */
        set({ fitViewResolver: null });
    }
    return {
        ...getInitialState({
            nodes,
            edges,
            width,
            height,
            fitView,
            fitViewOptions,
            minZoom,
            maxZoom,
            nodeOrigin,
            nodeExtent,
            defaultNodes,
            defaultEdges,
            zIndexMode,
        }),
        setNodes: (nodes) => {
            const { nodeLookup, parentLookup, nodeOrigin, nodeExtent, elevateNodesOnSelect, fitViewQueued, zIndexMode, nodesSelectionActive, } = get();
            /*
             * setNodes() is called exclusively in response to user actions:
             * - either when the `<ReactFlow nodes>` prop is updated in the controlled ReactFlow setup,
             * - or when the user calls something like `reactFlowInstance.setNodes()` in an uncontrolled ReactFlow setup.
             *
             * When this happens, we take the note objects passed by the user and extend them with fields
             * relevant for internal React Flow operations.
             */
            const { nodesInitialized, hasSelectedNodes } = adoptUserNodes(nodes, nodeLookup, parentLookup, {
                nodeOrigin,
                nodeExtent,
                elevateNodesOnSelect,
                checkEquality: true,
                zIndexMode,
            });
            const nextNodesSelectionActive = nodesSelectionActive && hasSelectedNodes;
            if (fitViewQueued && nodesInitialized) {
                resolveFitView();
                set({
                    nodes,
                    nodesInitialized,
                    fitViewQueued: false,
                    fitViewOptions: undefined,
                    nodesSelectionActive: nextNodesSelectionActive,
                });
            }
            else {
                set({ nodes, nodesInitialized, nodesSelectionActive: nextNodesSelectionActive });
            }
        },
        setEdges: (edges) => {
            const { connectionLookup, edgeLookup } = get();
            updateConnectionLookup(connectionLookup, edgeLookup, edges);
            set({ edges });
        },
        setDefaultNodesAndEdges: (nodes, edges) => {
            if (nodes) {
                const { setNodes } = get();
                setNodes(nodes);
                set({ hasDefaultNodes: true });
            }
            if (edges) {
                const { setEdges } = get();
                setEdges(edges);
                set({ hasDefaultEdges: true });
            }
        },
        /*
         * Every node gets registered at a ResizeObserver. Whenever a node
         * changes its dimensions, this function is called to measure the
         * new dimensions and update the nodes.
         */
        updateNodeInternals: (updates) => {
            const { triggerNodeChanges, nodeLookup, parentLookup, domNode, nodeOrigin, nodeExtent, debug, fitViewQueued, zIndexMode, } = get();
            const { changes, updatedInternals } = updateNodeInternals(updates, nodeLookup, parentLookup, domNode, nodeOrigin, nodeExtent, zIndexMode);
            if (!updatedInternals) {
                return;
            }
            updateAbsolutePositions(nodeLookup, parentLookup, { nodeOrigin, nodeExtent, zIndexMode });
            if (fitViewQueued) {
                resolveFitView();
                set({ fitViewQueued: false, fitViewOptions: undefined });
            }
            else {
                // we always want to trigger useStore calls whenever updateNodeInternals is called
                set({});
            }
            if (changes?.length > 0) {
                if (debug) {
                    console.log('React Flow: trigger node changes', changes);
                }
                triggerNodeChanges?.(changes);
            }
        },
        updateNodePositions: (nodeDragItems, dragging = false) => {
            const parentExpandChildren = [];
            let changes = [];
            const { nodeLookup, triggerNodeChanges, connection, updateConnection, onNodesChangeMiddlewareMap } = get();
            for (const [id, dragItem] of nodeDragItems) {
                // we are using the nodelookup to be sure to use the current expandParent and parentId value
                const node = nodeLookup.get(id);
                const expandParent = !!(node?.expandParent && node?.parentId && dragItem?.position);
                const change = {
                    id,
                    type: 'position',
                    position: expandParent
                        ? {
                            x: Math.max(0, dragItem.position.x),
                            y: Math.max(0, dragItem.position.y),
                        }
                        : dragItem.position,
                    dragging,
                };
                if (node && connection.inProgress && connection.fromNode.id === node.id) {
                    const updatedFrom = getHandlePosition(node, connection.fromHandle, Position.Left, true);
                    updateConnection({ ...connection, from: updatedFrom });
                }
                if (expandParent && node.parentId) {
                    parentExpandChildren.push({
                        id,
                        parentId: node.parentId,
                        rect: {
                            ...dragItem.internals.positionAbsolute,
                            width: dragItem.measured.width ?? 0,
                            height: dragItem.measured.height ?? 0,
                        },
                    });
                }
                changes.push(change);
            }
            if (parentExpandChildren.length > 0) {
                const { parentLookup, nodeOrigin } = get();
                const parentExpandChanges = handleExpandParent(parentExpandChildren, nodeLookup, parentLookup, nodeOrigin);
                changes.push(...parentExpandChanges);
            }
            for (const middleware of onNodesChangeMiddlewareMap.values()) {
                changes = middleware(changes);
            }
            triggerNodeChanges(changes);
        },
        triggerNodeChanges: (changes) => {
            const { onNodesChange, setNodes, nodes, hasDefaultNodes, debug } = get();
            if (changes?.length) {
                if (hasDefaultNodes) {
                    const updatedNodes = applyNodeChanges(changes, nodes);
                    setNodes(updatedNodes);
                }
                if (debug) {
                    console.log('React Flow: trigger node changes', changes);
                }
                onNodesChange?.(changes);
            }
        },
        triggerEdgeChanges: (changes) => {
            const { onEdgesChange, setEdges, edges, hasDefaultEdges, debug } = get();
            if (changes?.length) {
                if (hasDefaultEdges) {
                    const updatedEdges = applyEdgeChanges(changes, edges);
                    setEdges(updatedEdges);
                }
                if (debug) {
                    console.log('React Flow: trigger edge changes', changes);
                }
                onEdgesChange?.(changes);
            }
        },
        addSelectedNodes: (selectedNodeIds) => {
            const { multiSelectionActive, edgeLookup, nodeLookup, triggerNodeChanges, triggerEdgeChanges } = get();
            if (multiSelectionActive) {
                const nodeChanges = selectedNodeIds.map((nodeId) => createSelectionChange(nodeId, true));
                triggerNodeChanges(nodeChanges);
                return;
            }
            triggerNodeChanges(getSelectionChanges(nodeLookup, new Set([...selectedNodeIds])));
            triggerEdgeChanges(getSelectionChanges(edgeLookup));
        },
        addSelectedEdges: (selectedEdgeIds) => {
            const { multiSelectionActive, edgeLookup, nodeLookup, triggerNodeChanges, triggerEdgeChanges } = get();
            if (multiSelectionActive) {
                const changedEdges = selectedEdgeIds.map((edgeId) => createSelectionChange(edgeId, true));
                triggerEdgeChanges(changedEdges);
                return;
            }
            triggerEdgeChanges(getSelectionChanges(edgeLookup, new Set([...selectedEdgeIds])));
            triggerNodeChanges(getSelectionChanges(nodeLookup, new Set()));
        },
        unselectNodesAndEdges: ({ nodes, edges } = {}) => {
            const { edges: storeEdges, nodes: storeNodes, nodeLookup, triggerNodeChanges, triggerEdgeChanges } = get();
            const nodesToUnselect = nodes ? nodes : storeNodes;
            const edgesToUnselect = edges ? edges : storeEdges;
            const nodeChanges = [];
            for (const node of nodesToUnselect) {
                if (!node.selected) {
                    continue; // skip changing nodes that are not selected
                }
                nodeChanges.push(createSelectionChange(node.id, false));
            }
            const edgeChanges = [];
            for (const edge of edgesToUnselect) {
                if (!edge.selected) {
                    continue; // skip changing edges that are not selected
                }
                edgeChanges.push(createSelectionChange(edge.id, false));
            }
            triggerNodeChanges(nodeChanges);
            triggerEdgeChanges(edgeChanges);
        },
        setMinZoom: (minZoom) => {
            const { panZoom, maxZoom } = get();
            panZoom?.setScaleExtent([minZoom, maxZoom]);
            set({ minZoom });
        },
        setMaxZoom: (maxZoom) => {
            const { panZoom, minZoom } = get();
            panZoom?.setScaleExtent([minZoom, maxZoom]);
            set({ maxZoom });
        },
        setTranslateExtent: (translateExtent) => {
            get().panZoom?.setTranslateExtent(translateExtent);
            set({ translateExtent });
        },
        resetSelectedElements: () => {
            const { edges, nodes, triggerNodeChanges, triggerEdgeChanges, elementsSelectable } = get();
            if (!elementsSelectable) {
                return;
            }
            const nodeChanges = nodes.reduce((res, node) => (node.selected ? [...res, createSelectionChange(node.id, false)] : res), []);
            const edgeChanges = edges.reduce((res, edge) => (edge.selected ? [...res, createSelectionChange(edge.id, false)] : res), []);
            triggerNodeChanges(nodeChanges);
            triggerEdgeChanges(edgeChanges);
        },
        setNodeExtent: (nextNodeExtent) => {
            const { nodes, nodeLookup, parentLookup, nodeOrigin, elevateNodesOnSelect, nodeExtent, zIndexMode } = get();
            if (nextNodeExtent[0][0] === nodeExtent[0][0] &&
                nextNodeExtent[0][1] === nodeExtent[0][1] &&
                nextNodeExtent[1][0] === nodeExtent[1][0] &&
                nextNodeExtent[1][1] === nodeExtent[1][1]) {
                return;
            }
            adoptUserNodes(nodes, nodeLookup, parentLookup, {
                nodeOrigin,
                nodeExtent: nextNodeExtent,
                elevateNodesOnSelect,
                checkEquality: false,
                zIndexMode,
            });
            set({ nodeExtent: nextNodeExtent });
        },
        panBy: (delta) => {
            const { transform, width, height, panZoom, translateExtent } = get();
            return panBy({ delta, panZoom, transform, translateExtent, width, height });
        },
        setCenter: async (x, y, options) => {
            const { width, height, maxZoom, panZoom } = get();
            if (!panZoom) {
                return false;
            }
            const nextZoom = typeof options?.zoom !== 'undefined' ? options.zoom : maxZoom;
            await panZoom.setViewport({
                x: width / 2 - x * nextZoom,
                y: height / 2 - y * nextZoom,
                zoom: nextZoom,
            }, { duration: options?.duration, ease: options?.ease, interpolate: options?.interpolate });
            return true;
        },
        cancelConnection: () => {
            set({
                connection: { ...initialConnection },
            });
        },
        updateConnection: (connection) => {
            set({ connection });
        },
        reset: () => set({ ...getInitialState() }),
    };
}, Object.is);

/**
 * The `<ReactFlowProvider />` component is a [context provider](https://react.dev/learn/passing-data-deeply-with-context#)
 * that makes it possible to access a flow's internal state outside of the
 * [`<ReactFlow />`](/api-reference/react-flow) component. Many of the hooks we
 * provide rely on this component to work.
 * @public
 *
 * @example
 * ```tsx
 *import { ReactFlow, ReactFlowProvider, useNodes } from '@xyflow/react'
 *
 *export default function Flow() {
 *  return (
 *    <ReactFlowProvider>
 *      <ReactFlow nodes={...} edges={...} />
 *      <Sidebar />
 *    </ReactFlowProvider>
 *  );
 *}
 *
 *function Sidebar() {
 *  // This hook will only work if the component it's used in is a child of a
 *  // <ReactFlowProvider />.
 *  const nodes = useNodes()
 *
 *  return <aside>do something with nodes</aside>;
 *}
 *```
 *
 * @remarks If you're using a router and want your flow's state to persist across routes,
 * it's vital that you place the `<ReactFlowProvider />` component _outside_ of
 * your router. If you have multiple flows on the same page you will need to use a separate
 * `<ReactFlowProvider />` for each flow.
 */
function ReactFlowProvider({ initialNodes: nodes, initialEdges: edges, defaultNodes, defaultEdges, initialWidth: width, initialHeight: height, initialMinZoom: minZoom, initialMaxZoom: maxZoom, initialFitViewOptions: fitViewOptions, fitView, nodeOrigin, nodeExtent, zIndexMode, children, }) {
    const [store] = useState(() => createStore({
        nodes,
        edges,
        defaultNodes,
        defaultEdges,
        width,
        height,
        fitView,
        minZoom,
        maxZoom,
        fitViewOptions,
        nodeOrigin,
        nodeExtent,
        zIndexMode,
    }));
    return (jsx(Provider$1, { value: store, children: jsx(BatchProvider, { children: jsx(HandleConfigProvider, { children: children }) }) }));
}

function Wrapper({ children, nodes, edges, defaultNodes, defaultEdges, width, height, fitView, fitViewOptions, minZoom, maxZoom, nodeOrigin, nodeExtent, zIndexMode, }) {
    const isWrapped = useContext(StoreContext);
    if (isWrapped) {
        /*
         * we need to wrap it with a fragment because it's not allowed for children to be a ReactNode
         * https://github.com/DefinitelyTyped/DefinitelyTyped/issues/18051
         */
        return jsx(Fragment, { children: children });
    }
    return (jsx(ReactFlowProvider, { initialNodes: nodes, initialEdges: edges, defaultNodes: defaultNodes, defaultEdges: defaultEdges, initialWidth: width, initialHeight: height, fitView: fitView, initialFitViewOptions: fitViewOptions, initialMinZoom: minZoom, initialMaxZoom: maxZoom, nodeOrigin: nodeOrigin, nodeExtent: nodeExtent, zIndexMode: zIndexMode, children: children }));
}

const wrapperStyle = {
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    position: 'relative',
    zIndex: 0,
};
function ReactFlow({ nodes, edges, defaultNodes, defaultEdges, className, nodeTypes, edgeTypes, onNodeClick, onEdgeClick, onInit, onMove, onMoveStart, onMoveEnd, onConnect, onConnectStart, onConnectEnd, onClickConnectStart, onClickConnectEnd, onNodeMouseEnter, onNodeMouseMove, onNodeMouseLeave, onNodeContextMenu, onNodeDoubleClick, onNodeDragStart, onNodeDrag, onNodeDragStop, onNodesDelete, onEdgesDelete, onDelete, onSelectionChange, onSelectionDragStart, onSelectionDrag, onSelectionDragStop, onSelectionContextMenu, onSelectionStart, onSelectionEnd, onBeforeDelete, connectionMode, connectionLineType = ConnectionLineType.Bezier, connectionLineStyle, connectionLineComponent, connectionLineContainerStyle, deleteKeyCode = 'Backspace', selectionKeyCode = 'Shift', selectionOnDrag = false, selectionMode = SelectionMode.Full, panActivationKeyCode = 'Space', multiSelectionKeyCode = isMacOs() ? 'Meta' : 'Control', zoomActivationKeyCode = isMacOs() ? 'Meta' : 'Control', snapToGrid, snapGrid, onlyRenderVisibleElements = false, selectNodesOnDrag, nodesDraggable, autoPanOnNodeFocus, nodesConnectable, nodesFocusable, nodeOrigin = defaultNodeOrigin, edgesFocusable, edgesReconnectable, elementsSelectable = true, defaultViewport: defaultViewport$1 = defaultViewport, minZoom = 0.5, maxZoom = 2, translateExtent = infiniteExtent, preventScrolling = true, nodeExtent, defaultMarkerColor = '#b1b1b7', zoomOnScroll = true, zoomOnPinch = true, panOnScroll = false, panOnScrollSpeed = 0.5, panOnScrollMode = PanOnScrollMode.Free, zoomOnDoubleClick = true, panOnDrag = true, onPaneClick, onPaneMouseEnter, onPaneMouseMove, onPaneMouseLeave, onPaneScroll, onPaneContextMenu, paneClickDistance = 1, nodeClickDistance = 0, children, onReconnect, onReconnectStart, onReconnectEnd, onEdgeContextMenu, onEdgeDoubleClick, onEdgeMouseEnter, onEdgeMouseMove, onEdgeMouseLeave, reconnectRadius = 10, onNodesChange, onEdgesChange, noDragClassName = 'nodrag', noWheelClassName = 'nowheel', noPanClassName = 'nopan', fitView, fitViewOptions, connectOnClick, attributionPosition, proOptions, defaultEdgeOptions, elevateNodesOnSelect = true, elevateEdgesOnSelect = false, disableKeyboardA11y = false, autoPanOnConnect, autoPanOnNodeDrag, autoPanOnSelection = true, autoPanSpeed, connectionRadius, isValidConnection, onError, style, id, nodeDragThreshold, connectionDragThreshold, viewport, onViewportChange, width, height, colorMode = 'light', debug, onScroll, ariaLabelConfig, zIndexMode = 'basic', ...rest }, ref) {
    const rfId = id || '1';
    const colorModeClassName = useColorModeClass(colorMode);
    // Undo scroll events, preventing viewport from shifting when nodes outside of it are focused
    const wrapperOnScroll = useCallback((e) => {
        e.currentTarget.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        onScroll?.(e);
    }, [onScroll]);
    return (jsx("div", { "data-testid": "rf__wrapper", ...rest, onScroll: wrapperOnScroll, style: { ...style, ...wrapperStyle }, ref: ref, className: cc(['react-flow', className, colorModeClassName]), id: id, role: "application", children: jsxs(Wrapper, { nodes: nodes, edges: edges, width: width, height: height, fitView: fitView, fitViewOptions: fitViewOptions, minZoom: minZoom, maxZoom: maxZoom, nodeOrigin: nodeOrigin, nodeExtent: nodeExtent, zIndexMode: zIndexMode, children: [jsx(StoreUpdater, { nodes: nodes, edges: edges, defaultNodes: defaultNodes, defaultEdges: defaultEdges, onConnect: onConnect, onConnectStart: onConnectStart, onConnectEnd: onConnectEnd, onClickConnectStart: onClickConnectStart, onClickConnectEnd: onClickConnectEnd, nodesDraggable: nodesDraggable, autoPanOnNodeFocus: autoPanOnNodeFocus, nodesConnectable: nodesConnectable, nodesFocusable: nodesFocusable, edgesFocusable: edgesFocusable, edgesReconnectable: edgesReconnectable, elementsSelectable: elementsSelectable, elevateNodesOnSelect: elevateNodesOnSelect, elevateEdgesOnSelect: elevateEdgesOnSelect, minZoom: minZoom, maxZoom: maxZoom, nodeExtent: nodeExtent, onNodesChange: onNodesChange, onEdgesChange: onEdgesChange, snapToGrid: snapToGrid, snapGrid: snapGrid, connectionMode: connectionMode, translateExtent: translateExtent, connectOnClick: connectOnClick, defaultEdgeOptions: defaultEdgeOptions, fitView: fitView, fitViewOptions: fitViewOptions, onNodesDelete: onNodesDelete, onEdgesDelete: onEdgesDelete, onDelete: onDelete, onNodeDragStart: onNodeDragStart, onNodeDrag: onNodeDrag, onNodeDragStop: onNodeDragStop, onSelectionDrag: onSelectionDrag, onSelectionDragStart: onSelectionDragStart, onSelectionDragStop: onSelectionDragStop, onMove: onMove, onMoveStart: onMoveStart, onMoveEnd: onMoveEnd, noPanClassName: noPanClassName, nodeOrigin: nodeOrigin, rfId: rfId, autoPanOnConnect: autoPanOnConnect, autoPanOnNodeDrag: autoPanOnNodeDrag, autoPanSpeed: autoPanSpeed, onError: onError, connectionRadius: connectionRadius, isValidConnection: isValidConnection, selectNodesOnDrag: selectNodesOnDrag, nodeDragThreshold: nodeDragThreshold, connectionDragThreshold: connectionDragThreshold, onBeforeDelete: onBeforeDelete, debug: debug, ariaLabelConfig: ariaLabelConfig, zIndexMode: zIndexMode }), jsx(GraphView, { onInit: onInit, onNodeClick: onNodeClick, onEdgeClick: onEdgeClick, onNodeMouseEnter: onNodeMouseEnter, onNodeMouseMove: onNodeMouseMove, onNodeMouseLeave: onNodeMouseLeave, onNodeContextMenu: onNodeContextMenu, onNodeDoubleClick: onNodeDoubleClick, nodeTypes: nodeTypes, edgeTypes: edgeTypes, connectionLineType: connectionLineType, connectionLineStyle: connectionLineStyle, connectionLineComponent: connectionLineComponent, connectionLineContainerStyle: connectionLineContainerStyle, selectionKeyCode: selectionKeyCode, selectionOnDrag: selectionOnDrag, selectionMode: selectionMode, deleteKeyCode: deleteKeyCode, multiSelectionKeyCode: multiSelectionKeyCode, panActivationKeyCode: panActivationKeyCode, zoomActivationKeyCode: zoomActivationKeyCode, onlyRenderVisibleElements: onlyRenderVisibleElements, defaultViewport: defaultViewport$1, translateExtent: translateExtent, minZoom: minZoom, maxZoom: maxZoom, preventScrolling: preventScrolling, zoomOnScroll: zoomOnScroll, zoomOnPinch: zoomOnPinch, zoomOnDoubleClick: zoomOnDoubleClick, panOnScroll: panOnScroll, panOnScrollSpeed: panOnScrollSpeed, panOnScrollMode: panOnScrollMode, panOnDrag: panOnDrag, autoPanOnSelection: autoPanOnSelection, onPaneClick: onPaneClick, onPaneMouseEnter: onPaneMouseEnter, onPaneMouseMove: onPaneMouseMove, onPaneMouseLeave: onPaneMouseLeave, onPaneScroll: onPaneScroll, onPaneContextMenu: onPaneContextMenu, paneClickDistance: paneClickDistance, nodeClickDistance: nodeClickDistance, onSelectionContextMenu: onSelectionContextMenu, onSelectionStart: onSelectionStart, onSelectionEnd: onSelectionEnd, onReconnect: onReconnect, onReconnectStart: onReconnectStart, onReconnectEnd: onReconnectEnd, onEdgeContextMenu: onEdgeContextMenu, onEdgeDoubleClick: onEdgeDoubleClick, onEdgeMouseEnter: onEdgeMouseEnter, onEdgeMouseMove: onEdgeMouseMove, onEdgeMouseLeave: onEdgeMouseLeave, reconnectRadius: reconnectRadius, defaultMarkerColor: defaultMarkerColor, noDragClassName: noDragClassName, noWheelClassName: noWheelClassName, noPanClassName: noPanClassName, rfId: rfId, disableKeyboardA11y: disableKeyboardA11y, nodeExtent: nodeExtent, viewport: viewport, onViewportChange: onViewportChange, nodesDraggable: nodesDraggable }), jsx(SelectionListener, { onSelectionChange: onSelectionChange }), children, jsx(Attribution, { proOptions: proOptions, position: attributionPosition }), jsx(A11yDescriptions, { rfId: rfId, disableKeyboardA11y: disableKeyboardA11y })] }) }));
}
/**
 * The `<ReactFlow />` component is the heart of your React Flow application.
 * It renders your nodes and edges and handles user interaction
 *
 * @public
 *
 * @example
 * ```tsx
 *import { ReactFlow } from '@xyflow/react'
 *
 *export default function Flow() {
 *  return (<ReactFlow
 *    nodes={...}
 *    edges={...}
 *    onNodesChange={...}
 *    ...
 *  />);
 *}
 *```
 */
var index = fixedForwardRef(ReactFlow);

/**
 * This hook makes it easy to prototype a controlled flow where you manage the
 * state of nodes and edges outside the `ReactFlowInstance`. You can think of it
 * like React's `useState` hook with an additional helper callback.
 *
 * @public
 * @returns
 * - `nodes`: The current array of nodes. You might pass this directly to the `nodes` prop of your
 * `<ReactFlow />` component, or you may want to manipulate it first to perform some layouting,
 * for example.
 * - `setNodes`: A function that you can use to update the nodes. You can pass it a new array of
 * nodes or a callback that receives the current array of nodes and returns a new array of nodes.
 * This is the same as the second element of the tuple returned by React's `useState` hook.
 * - `onNodesChange`: A handy callback that can take an array of `NodeChanges` and update the nodes
 * state accordingly. You'll typically pass this directly to the `onNodesChange` prop of your
 * `<ReactFlow />` component.
 * @example
 *
 *```tsx
 *import { ReactFlow, useNodesState, useEdgesState } from '@xyflow/react';
 *
 *const initialNodes = [];
 *const initialEdges = [];
 *
 *export default function () {
 *  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
 *  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
 *
 *  return (
 *    <ReactFlow
 *      nodes={nodes}
 *      edges={edges}
 *      onNodesChange={onNodesChange}
 *      onEdgesChange={onEdgesChange}
 *    />
 *  );
 *}
 *```
 *
 * @remarks This hook was created to make prototyping easier and our documentation
 * examples clearer. Although it is OK to use this hook in production, in
 * practice you may want to use a more sophisticated state management solution
 * like Zustand {@link https://reactflow.dev/docs/guides/state-management/} instead.
 *
 */
function useNodesState(initialNodes) {
    const [nodes, setNodes] = useState(initialNodes);
    const onNodesChange = useCallback((changes) => setNodes((nds) => applyNodeChanges(changes, nds)), []);
    return [nodes, setNodes, onNodesChange];
}
/**
 * This hook makes it easy to prototype a controlled flow where you manage the
 * state of nodes and edges outside the `ReactFlowInstance`. You can think of it
 * like React's `useState` hook with an additional helper callback.
 *
 * @public
 * @returns
 * - `edges`: The current array of edges. You might pass this directly to the `edges` prop of your
 * `<ReactFlow />` component, or you may want to manipulate it first to perform some layouting,
 * for example.
 *
 * - `setEdges`: A function that you can use to update the edges. You can pass it a new array of
 * edges or a callback that receives the current array of edges and returns a new array of edges.
 * This is the same as the second element of the tuple returned by React's `useState` hook.
 *
 * - `onEdgesChange`: A handy callback that can take an array of `EdgeChanges` and update the edges
 * state accordingly. You'll typically pass this directly to the `onEdgesChange` prop of your
 * `<ReactFlow />` component.
 * @example
 *
 *```tsx
 *import { ReactFlow, useNodesState, useEdgesState } from '@xyflow/react';
 *
 *const initialNodes = [];
 *const initialEdges = [];
 *
 *export default function () {
 *  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
 *  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
 *
 *  return (
 *    <ReactFlow
 *      nodes={nodes}
 *      edges={edges}
 *      onNodesChange={onNodesChange}
 *      onEdgesChange={onEdgesChange}
 *    />
 *  );
 *}
 *```
 *
 * @remarks This hook was created to make prototyping easier and our documentation
 * examples clearer. Although it is OK to use this hook in production, in
 * practice you may want to use a more sophisticated state management solution
 * like Zustand {@link https://reactflow.dev/docs/guides/state-management/} instead.
 *
 */
function useEdgesState(initialEdges) {
    const [edges, setEdges] = useState(initialEdges);
    const onEdgesChange = useCallback((changes) => setEdges((eds) => applyEdgeChanges(changes, eds)), []);
    return [edges, setEdges, onEdgesChange];
}

const selector$4 = (options) => (s) => {
    if (!options.includeHiddenNodes) {
        return s.nodesInitialized;
    }
    if (s.nodeLookup.size === 0) {
        return false;
    }
    for (const [, { internals }] of s.nodeLookup) {
        if (internals.handleBounds === undefined || !nodeHasDimensions(internals.userNode)) {
            return false;
        }
    }
    return true;
};
/**
 * This hook tells you whether all the nodes in a flow have been measured and given
 *a width and height. When you add a node to the flow, this hook will return
 *`false` and then `true` again once the node has been measured.
 *
 * @public
 * @returns Whether or not the nodes have been initialized by the `<ReactFlow />` component and
 * given a width and height.
 *
 * @example
 * ```jsx
 *import { useReactFlow, useNodesInitialized } from '@xyflow/react';
 *const { useEffect, useState } = craftercms.libs.React;
 *
 *const options = {
 *  includeHiddenNodes: false,
 *};
 *
 *export default function useLayout() {
 *  const { getNodes } = useReactFlow();
 *  const nodesInitialized = useNodesInitialized(options);
 *  const [layoutedNodes, setLayoutedNodes] = useState(getNodes());
 *
 *  useEffect(() => {
 *    if (nodesInitialized) {
 *      setLayoutedNodes(yourLayoutingFunction(getNodes()));
 *    }
 *  }, [nodesInitialized]);
 *
 *  return layoutedNodes;
 *}
 *```
 */
function useNodesInitialized(options = {
    includeHiddenNodes: false,
}) {
    const initialized = useStore(selector$4(options));
    return initialized;
}

function LinePattern({ dimensions, lineWidth, variant, className }) {
    return (jsx("path", { strokeWidth: lineWidth, d: `M${dimensions[0] / 2} 0 V${dimensions[1]} M0 ${dimensions[1] / 2} H${dimensions[0]}`, className: cc(['react-flow__background-pattern', variant, className]) }));
}
function DotPattern({ radius, className }) {
    return (jsx("circle", { cx: radius, cy: radius, r: radius, className: cc(['react-flow__background-pattern', 'dots', className]) }));
}

/**
 * The three variants are exported as an enum for convenience. You can either import
 * the enum and use it like `BackgroundVariant.Lines` or you can use the raw string
 * value directly.
 * @public
 */
var BackgroundVariant;
(function (BackgroundVariant) {
    BackgroundVariant["Lines"] = "lines";
    BackgroundVariant["Dots"] = "dots";
    BackgroundVariant["Cross"] = "cross";
})(BackgroundVariant || (BackgroundVariant = {}));

const defaultSize = {
    [BackgroundVariant.Dots]: 1,
    [BackgroundVariant.Lines]: 1,
    [BackgroundVariant.Cross]: 6,
};
const selector$3 = (s) => ({ transform: s.transform, patternId: `pattern-${s.rfId}` });
function BackgroundComponent({ id, variant = BackgroundVariant.Dots, 
// only used for dots and cross
gap = 20, 
// only used for lines and cross
size, lineWidth = 1, offset = 0, color, bgColor, style, className, patternClassName, }) {
    const ref = useRef(null);
    const { transform, patternId } = useStore(selector$3, shallow$1);
    const patternSize = size || defaultSize[variant];
    const isDots = variant === BackgroundVariant.Dots;
    const isCross = variant === BackgroundVariant.Cross;
    const gapXY = Array.isArray(gap) ? gap : [gap, gap];
    const scaledGap = [gapXY[0] * transform[2] || 1, gapXY[1] * transform[2] || 1];
    const scaledSize = patternSize * transform[2];
    const offsetXY = Array.isArray(offset) ? offset : [offset, offset];
    const patternDimensions = isCross ? [scaledSize, scaledSize] : scaledGap;
    const scaledOffset = [
        offsetXY[0] * transform[2] + patternDimensions[0] / 2,
        offsetXY[1] * transform[2] + patternDimensions[1] / 2,
    ];
    const _patternId = `${patternId}${id ? id : ''}`;
    return (jsxs("svg", { className: cc(['react-flow__background', className]), style: {
            ...style,
            ...containerStyle,
            '--xy-background-color-props': bgColor,
            '--xy-background-pattern-color-props': color,
        }, ref: ref, "data-testid": "rf__background", children: [jsx("pattern", { id: _patternId, x: transform[0] % scaledGap[0], y: transform[1] % scaledGap[1], width: scaledGap[0], height: scaledGap[1], patternUnits: "userSpaceOnUse", patternTransform: `translate(-${scaledOffset[0]},-${scaledOffset[1]})`, children: isDots ? (jsx(DotPattern, { radius: scaledSize / 2, className: patternClassName })) : (jsx(LinePattern, { dimensions: patternDimensions, lineWidth: lineWidth, variant: variant, className: patternClassName })) }), jsx("rect", { x: "0", y: "0", width: "100%", height: "100%", fill: `url(#${_patternId})` })] }));
}
BackgroundComponent.displayName = 'Background';
/**
 * The `<Background />` component makes it convenient to render different types of backgrounds common in node-based UIs. It comes with three variants: lines, dots and cross.
 *
 * @example
 *
 * A simple example of how to use the Background component.
 *
 * ```tsx
 * const { useState } = craftercms.libs.React;
 * import { ReactFlow, Background, BackgroundVariant } from '@xyflow/react';
 *
 * export default function Flow() {
 *   return (
 *     <ReactFlow defaultNodes={[...]} defaultEdges={[...]}>
 *       <Background color="#ccc" variant={BackgroundVariant.Dots} />
 *     </ReactFlow>
 *   );
 * }
 * ```
 *
 * @example
 *
 * In this example you can see how to combine multiple backgrounds
 *
 * ```tsx
 * import { ReactFlow, Background, BackgroundVariant } from '@xyflow/react';
 * import '@xyflow/react/dist/style.css';
 *
 * export default function Flow() {
 *   return (
 *     <ReactFlow defaultNodes={[...]} defaultEdges={[...]}>
 *       <Background
 *         id="1"
 *         gap={10}
 *         color="#f1f1f1"
 *         variant={BackgroundVariant.Lines}
 *       />
 *       <Background
 *         id="2"
 *         gap={100}
 *         color="#ccc"
 *         variant={BackgroundVariant.Lines}
 *       />
 *     </ReactFlow>
 *   );
 * }
 * ```
 *
 * @remarks
 *
 * When combining multiple <Background /> components it’s important to give each of them a unique id prop!
 *
 */
const Background = memo(BackgroundComponent);

function PlusIcon() {
    return (jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 32", children: jsx("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }) }));
}

function MinusIcon() {
    return (jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 5", children: jsx("path", { d: "M0 0h32v4.2H0z" }) }));
}

function FitViewIcon() {
    return (jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 30", children: jsx("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }) }));
}

function LockIcon() {
    return (jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }) }));
}

function UnlockIcon() {
    return (jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z" }) }));
}

/**
 * You can add buttons to the control panel by using the `<ControlButton />` component
 * and pass it as a child to the [`<Controls />`](/api-reference/components/controls) component.
 *
 * @public
 * @example
 *```jsx
 *import { MagicWand } from '@radix-ui/react-icons'
 *import { ReactFlow, Controls, ControlButton } from '@xyflow/react'
 *
 *export default function Flow() {
 *  return (
 *    <ReactFlow nodes={[...]} edges={[...]}>
 *      <Controls>
 *        <ControlButton onClick={() => alert('Something magical just happened. ✨')}>
 *          <MagicWand />
 *        </ControlButton>
 *      </Controls>
 *    </ReactFlow>
 *  )
 *}
 *```
 */
function ControlButton({ children, className, ...rest }) {
    return (jsx("button", { type: "button", className: cc(['react-flow__controls-button', className]), ...rest, children: children }));
}

const selector$2 = (s) => ({
    isInteractive: s.nodesDraggable || s.nodesConnectable || s.elementsSelectable,
    minZoomReached: s.transform[2] <= s.minZoom,
    maxZoomReached: s.transform[2] >= s.maxZoom,
    ariaLabelConfig: s.ariaLabelConfig,
});
function ControlsComponent({ style, showZoom = true, showFitView = true, showInteractive = true, fitViewOptions, onZoomIn, onZoomOut, onFitView, onInteractiveChange, className, children, position = 'bottom-left', orientation = 'vertical', 'aria-label': ariaLabel, }) {
    const store = useStoreApi();
    const { isInteractive, minZoomReached, maxZoomReached, ariaLabelConfig } = useStore(selector$2, shallow$1);
    const { zoomIn, zoomOut, fitView } = useReactFlow();
    const onZoomInHandler = () => {
        zoomIn();
        onZoomIn?.();
    };
    const onZoomOutHandler = () => {
        zoomOut();
        onZoomOut?.();
    };
    const onFitViewHandler = () => {
        fitView(fitViewOptions);
        onFitView?.();
    };
    const onToggleInteractivity = () => {
        store.setState({
            nodesDraggable: !isInteractive,
            nodesConnectable: !isInteractive,
            elementsSelectable: !isInteractive,
        });
        onInteractiveChange?.(!isInteractive);
    };
    const orientationClass = orientation === 'horizontal' ? 'horizontal' : 'vertical';
    return (jsxs(Panel, { className: cc(['react-flow__controls', orientationClass, className]), position: position, style: style, "data-testid": "rf__controls", "aria-label": ariaLabel ?? ariaLabelConfig['controls.ariaLabel'], children: [showZoom && (jsxs(Fragment, { children: [jsx(ControlButton, { onClick: onZoomInHandler, className: "react-flow__controls-zoomin", title: ariaLabelConfig['controls.zoomIn.ariaLabel'], "aria-label": ariaLabelConfig['controls.zoomIn.ariaLabel'], disabled: maxZoomReached, children: jsx(PlusIcon, {}) }), jsx(ControlButton, { onClick: onZoomOutHandler, className: "react-flow__controls-zoomout", title: ariaLabelConfig['controls.zoomOut.ariaLabel'], "aria-label": ariaLabelConfig['controls.zoomOut.ariaLabel'], disabled: minZoomReached, children: jsx(MinusIcon, {}) })] })), showFitView && (jsx(ControlButton, { className: "react-flow__controls-fitview", onClick: onFitViewHandler, title: ariaLabelConfig['controls.fitView.ariaLabel'], "aria-label": ariaLabelConfig['controls.fitView.ariaLabel'], children: jsx(FitViewIcon, {}) })), showInteractive && (jsx(ControlButton, { className: "react-flow__controls-interactive", onClick: onToggleInteractivity, title: ariaLabelConfig['controls.interactive.ariaLabel'], "aria-label": ariaLabelConfig['controls.interactive.ariaLabel'], children: isInteractive ? jsx(UnlockIcon, {}) : jsx(LockIcon, {}) })), children] }));
}
ControlsComponent.displayName = 'Controls';
/**
 * The `<Controls />` component renders a small panel that contains convenient
 * buttons to zoom in, zoom out, fit the view, and lock the viewport.
 *
 * @public
 * @example
 *```tsx
 *import { ReactFlow, Controls } from '@xyflow/react'
 *
 *export default function Flow() {
 *  return (
 *    <ReactFlow nodes={[...]} edges={[...]}>
 *      <Controls />
 *    </ReactFlow>
 *  )
 *}
 *```
 *
 * @remarks To extend or customise the controls, you can use the [`<ControlButton />`](/api-reference/components/control-button) component
 *
 */
const Controls = memo(ControlsComponent);

function MiniMapNodeComponent({ id, x, y, width, height, style, color, strokeColor, strokeWidth, className, borderRadius, shapeRendering, selected, onClick, }) {
    const { background, backgroundColor } = style || {};
    const fill = (color || background || backgroundColor);
    return (jsx("rect", { className: cc(['react-flow__minimap-node', { selected }, className]), x: x, y: y, rx: borderRadius, ry: borderRadius, width: width, height: height, style: {
            fill,
            stroke: strokeColor,
            strokeWidth,
        }, shapeRendering: shapeRendering, onClick: onClick ? (event) => onClick(event, id) : undefined }));
}
const MiniMapNode = memo(MiniMapNodeComponent);

const selectorNodeIds = (s) => s.nodes.map((node) => node.id);
const getAttrFunction = (func) => func instanceof Function ? func : () => func;
function MiniMapNodes({ nodeStrokeColor, nodeColor, nodeClassName = '', nodeBorderRadius = 5, nodeStrokeWidth, 
/*
 * We need to rename the prop to be `CapitalCase` so that JSX will render it as
 * a component properly.
 */
nodeComponent: NodeComponent = MiniMapNode, onClick, }) {
    const nodeIds = useStore(selectorNodeIds, shallow$1);
    const nodeColorFunc = getAttrFunction(nodeColor);
    const nodeStrokeColorFunc = getAttrFunction(nodeStrokeColor);
    const nodeClassNameFunc = getAttrFunction(nodeClassName);
    const shapeRendering = typeof window === 'undefined' || !!window.chrome ? 'crispEdges' : 'geometricPrecision';
    return (jsx(Fragment, { children: nodeIds.map((nodeId) => (
        /*
         * The split of responsibilities between MiniMapNodes and
         * NodeComponentWrapper may appear weird. However, it’s designed to
         * minimize the cost of updates when individual nodes change.
         *
         * For more details, see a similar commit in `NodeRenderer/index.tsx`.
         */
        jsx(NodeComponentWrapper, { id: nodeId, nodeColorFunc: nodeColorFunc, nodeStrokeColorFunc: nodeStrokeColorFunc, nodeClassNameFunc: nodeClassNameFunc, nodeBorderRadius: nodeBorderRadius, nodeStrokeWidth: nodeStrokeWidth, NodeComponent: NodeComponent, onClick: onClick, shapeRendering: shapeRendering }, nodeId))) }));
}
function NodeComponentWrapperInner({ id, nodeColorFunc, nodeStrokeColorFunc, nodeClassNameFunc, nodeBorderRadius, nodeStrokeWidth, shapeRendering, NodeComponent, onClick, }) {
    const { node, x, y, width, height } = useStore((s) => {
        const node = s.nodeLookup.get(id);
        if (!node) {
            return { node: undefined, x: 0, y: 0, width: 0, height: 0 };
        }
        const userNode = node.internals.userNode;
        const { x, y } = node.internals.positionAbsolute;
        const { width, height } = getNodeDimensions(userNode);
        return {
            node: userNode,
            x,
            y,
            width,
            height,
        };
    }, shallow$1);
    if (!node || node.hidden || !nodeHasDimensions(node)) {
        return null;
    }
    return (jsx(NodeComponent, { x: x, y: y, width: width, height: height, style: node.style, selected: !!node.selected, className: nodeClassNameFunc(node), color: nodeColorFunc(node), borderRadius: nodeBorderRadius, strokeColor: nodeStrokeColorFunc(node), strokeWidth: nodeStrokeWidth, shapeRendering: shapeRendering, onClick: onClick, id: node.id }));
}
const NodeComponentWrapper = memo(NodeComponentWrapperInner);
var MiniMapNodes$1 = memo(MiniMapNodes);

const defaultWidth = 200;
const defaultHeight = 150;
const filterHidden = (node) => !node.hidden;
const selector$1 = (s) => {
    const viewBB = {
        x: -s.transform[0] / s.transform[2],
        y: -s.transform[1] / s.transform[2],
        width: s.width / s.transform[2],
        height: s.height / s.transform[2],
    };
    /*
     * the bounds only cover the visible nodes, so we have to check for a visible node
     * here as well. getInternalNodesBounds returns a rect at the origin when nothing
     * passes the filter, which would stretch the bounds to include (0, 0).
     */
    let hasVisibleNode = false;
    for (const node of s.nodeLookup.values()) {
        if (!node.hidden) {
            hasVisibleNode = true;
            break;
        }
    }
    return {
        viewBB,
        boundingRect: hasVisibleNode
            ? getBoundsOfRects(getInternalNodesBounds(s.nodeLookup, { filter: filterHidden }), viewBB)
            : viewBB,
        rfId: s.rfId,
        panZoom: s.panZoom,
        translateExtent: s.translateExtent,
        flowWidth: s.width,
        flowHeight: s.height,
        ariaLabelConfig: s.ariaLabelConfig,
    };
};
const rectEqual = (a, b) => a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
// the selector builds new viewBB/boundingRect objects every call, so the default shallow equality always
// treats them as changed; comparing the rects by value lets the minimap skip re-renders when nothing moved
const areEqual = (a, b) => rectEqual(a.viewBB, b.viewBB) &&
    rectEqual(a.boundingRect, b.boundingRect) &&
    a.rfId === b.rfId &&
    a.panZoom === b.panZoom &&
    a.translateExtent === b.translateExtent &&
    a.flowWidth === b.flowWidth &&
    a.flowHeight === b.flowHeight &&
    a.ariaLabelConfig === b.ariaLabelConfig;
const ARIA_LABEL_KEY = 'react-flow__minimap-desc';
function MiniMapComponent({ style, className, nodeStrokeColor, nodeColor, nodeClassName = '', nodeBorderRadius = 5, nodeStrokeWidth, 
/*
 * We need to rename the prop to be `CapitalCase` so that JSX will render it as
 * a component properly.
 */
nodeComponent, bgColor, maskColor, maskStrokeColor, maskStrokeWidth, position = 'bottom-right', onClick, onNodeClick, pannable = false, zoomable = false, ariaLabel, inversePan, zoomStep = 1, offsetScale = 5, }) {
    const store = useStoreApi();
    const svg = useRef(null);
    const { boundingRect, panZoom, viewBB, rfId, translateExtent, flowWidth, flowHeight, ariaLabelConfig } = useStore(selector$1, areEqual);
    const elementWidth = style?.width ?? defaultWidth;
    const elementHeight = style?.height ?? defaultHeight;
    const scaledWidth = boundingRect.width / elementWidth;
    const scaledHeight = boundingRect.height / elementHeight;
    const viewScale = Math.max(scaledWidth, scaledHeight);
    const viewWidth = viewScale * elementWidth;
    const viewHeight = viewScale * elementHeight;
    const offset = offsetScale * viewScale;
    const x = boundingRect.x - (viewWidth - boundingRect.width) / 2 - offset;
    const y = boundingRect.y - (viewHeight - boundingRect.height) / 2 - offset;
    const width = viewWidth + offset * 2;
    const height = viewHeight + offset * 2;
    const labelledBy = `${ARIA_LABEL_KEY}-${rfId}`;
    const viewScaleRef = useRef(0);
    const minimapInstance = useRef();
    viewScaleRef.current = viewScale;
    useEffect(() => {
        const currentPanZoom = store.getState().panZoom;
        if (svg.current && currentPanZoom) {
            minimapInstance.current = XYMinimap({
                domNode: svg.current,
                panZoom: currentPanZoom,
                getTransform: () => store.getState().transform,
                getViewScale: () => viewScaleRef.current,
            });
            return () => {
                minimapInstance.current?.destroy();
            };
        }
    }, [panZoom]);
    useEffect(() => {
        minimapInstance.current?.update({
            translateExtent,
            width: flowWidth,
            height: flowHeight,
            inversePan,
            pannable,
            zoomStep,
            zoomable,
        });
    }, [pannable, zoomable, inversePan, zoomStep, translateExtent, flowWidth, flowHeight]);
    const onSvgClick = onClick
        ? (event) => {
            const [x, y] = minimapInstance.current?.pointer(event) || [0, 0];
            onClick(event, { x, y });
        }
        : undefined;
    const nodeClickHandler = useCallback((event, nodeId) => {
        const node = store.getState().nodeLookup.get(nodeId).internals.userNode;
        onNodeClick?.(event, node);
    }, [onNodeClick]);
    const onSvgNodeClick = onNodeClick ? nodeClickHandler : undefined;
    const _ariaLabel = ariaLabel ?? ariaLabelConfig['minimap.ariaLabel'];
    return (jsx(Panel, { position: position, style: {
            ...style,
            '--xy-minimap-background-color-props': typeof bgColor === 'string' ? bgColor : undefined,
            '--xy-minimap-mask-background-color-props': typeof maskColor === 'string' ? maskColor : undefined,
            '--xy-minimap-mask-stroke-color-props': typeof maskStrokeColor === 'string' ? maskStrokeColor : undefined,
            '--xy-minimap-mask-stroke-width-props': typeof maskStrokeWidth === 'number' ? maskStrokeWidth * viewScale : undefined,
            '--xy-minimap-node-background-color-props': typeof nodeColor === 'string' ? nodeColor : undefined,
            '--xy-minimap-node-stroke-color-props': typeof nodeStrokeColor === 'string' ? nodeStrokeColor : undefined,
            '--xy-minimap-node-stroke-width-props': typeof nodeStrokeWidth === 'number' ? nodeStrokeWidth : undefined,
        }, className: cc(['react-flow__minimap', className]), "data-testid": "rf__minimap", children: jsxs("svg", { width: elementWidth, height: elementHeight, viewBox: `${x} ${y} ${width} ${height}`, className: "react-flow__minimap-svg", role: "img", "aria-labelledby": labelledBy, ref: svg, onClick: onSvgClick, children: [_ariaLabel && jsx("title", { id: labelledBy, children: _ariaLabel }), jsx(MiniMapNodes$1, { onClick: onSvgNodeClick, nodeColor: nodeColor, nodeStrokeColor: nodeStrokeColor, nodeBorderRadius: nodeBorderRadius, nodeClassName: nodeClassName, nodeStrokeWidth: nodeStrokeWidth, nodeComponent: nodeComponent }), jsx("path", { className: "react-flow__minimap-mask", d: `M${x - offset},${y - offset}h${width + offset * 2}v${height + offset * 2}h${-width - offset * 2}z
        M${viewBB.x},${viewBB.y}h${viewBB.width}v${viewBB.height}h${-viewBB.width}z`, fillRule: "evenodd", pointerEvents: "none" })] }) }));
}
MiniMapComponent.displayName = 'MiniMap';
/**
 * The `<MiniMap />` component can be used to render an overview of your flow. It
 * renders each node as an SVG element and visualizes where the current viewport is
 * in relation to the rest of the flow.
 *
 * @public
 * @example
 *
 * ```jsx
 *import { ReactFlow, MiniMap } from '@xyflow/react';
 *
 *export default function Flow() {
 *  return (
 *    <ReactFlow nodes={[...]} edges={[...]}>
 *      <MiniMap nodeStrokeWidth={3} />
 *    </ReactFlow>
 *  );
 *}
 *```
 */
memo(MiniMapComponent);

const scaleSelector = (calculateScale) => (store) => calculateScale ? `${Math.max(1 / store.transform[2], 1)}` : undefined;
const defaultPositions = {
    [ResizeControlVariant.Line]: 'right',
    [ResizeControlVariant.Handle]: 'bottom-right',
};
function ResizeControl({ nodeId, position, variant = ResizeControlVariant.Handle, className, style = undefined, children, color, minWidth = 10, minHeight = 10, maxWidth = Number.MAX_VALUE, maxHeight = Number.MAX_VALUE, keepAspectRatio = false, resizeDirection, autoScale = true, shouldResize, onResizeStart, onResize, onResizeEnd, }) {
    const contextNodeId = useNodeId();
    const id = typeof nodeId === 'string' ? nodeId : contextNodeId;
    const store = useStoreApi();
    const resizeControlRef = useRef(null);
    const isHandleControl = variant === ResizeControlVariant.Handle;
    const scale = useStore(useCallback(scaleSelector(isHandleControl && autoScale), [isHandleControl, autoScale]), shallow$1);
    const resizer = useRef(null);
    const controlPosition = position ?? defaultPositions[variant];
    useEffect(() => {
        if (!resizeControlRef.current || !id) {
            return;
        }
        if (!resizer.current) {
            resizer.current = XYResizer({
                domNode: resizeControlRef.current,
                nodeId: id,
                getStoreItems: () => {
                    const { nodeLookup, transform, snapGrid, snapToGrid, nodeOrigin, domNode } = store.getState();
                    return {
                        nodeLookup,
                        transform,
                        snapGrid,
                        snapToGrid,
                        nodeOrigin,
                        paneDomNode: domNode,
                    };
                },
                onChange: (change, childChanges) => {
                    const { triggerNodeChanges, nodeLookup, parentLookup, nodeOrigin } = store.getState();
                    const changes = [];
                    const nextPosition = { x: change.x, y: change.y };
                    const node = nodeLookup.get(id);
                    if (node && node.expandParent && node.parentId) {
                        const origin = node.origin ?? nodeOrigin;
                        const width = change.width ?? node.measured.width ?? 0;
                        const height = change.height ?? node.measured.height ?? 0;
                        const child = {
                            id: node.id,
                            parentId: node.parentId,
                            rect: {
                                width,
                                height,
                                ...evaluateAbsolutePosition({
                                    x: change.x ?? node.position.x,
                                    y: change.y ?? node.position.y,
                                }, { width, height }, node.parentId, nodeLookup, origin),
                            },
                        };
                        const parentExpandChanges = handleExpandParent([child], nodeLookup, parentLookup, nodeOrigin);
                        changes.push(...parentExpandChanges);
                        /*
                         * when the parent was expanded by the child node, its position will be clamped at
                         * 0,0 when node origin is 0,0 and to width, height if it's 1,1
                         */
                        nextPosition.x = change.x ? Math.max(origin[0] * width, change.x) : undefined;
                        nextPosition.y = change.y ? Math.max(origin[1] * height, change.y) : undefined;
                    }
                    if (nextPosition.x !== undefined && nextPosition.y !== undefined) {
                        const positionChange = {
                            id,
                            type: 'position',
                            position: { ...nextPosition },
                        };
                        changes.push(positionChange);
                    }
                    if (change.width !== undefined && change.height !== undefined) {
                        const setAttributes = !resizeDirection ? true : resizeDirection === 'horizontal' ? 'width' : 'height';
                        const dimensionChange = {
                            id,
                            type: 'dimensions',
                            resizing: true,
                            setAttributes,
                            dimensions: {
                                width: change.width,
                                height: change.height,
                            },
                        };
                        changes.push(dimensionChange);
                    }
                    for (const childChange of childChanges) {
                        const positionChange = {
                            ...childChange,
                            type: 'position',
                        };
                        changes.push(positionChange);
                    }
                    triggerNodeChanges(changes);
                },
                onEnd: ({ width, height }) => {
                    const dimensionChange = {
                        id: id,
                        type: 'dimensions',
                        resizing: false,
                        dimensions: {
                            width,
                            height,
                        },
                    };
                    store.getState().triggerNodeChanges([dimensionChange]);
                },
            });
        }
        resizer.current.update({
            controlPosition,
            boundaries: {
                minWidth,
                minHeight,
                maxWidth,
                maxHeight,
            },
            keepAspectRatio,
            resizeDirection,
            onResizeStart,
            onResize,
            onResizeEnd,
            shouldResize,
        });
        return () => {
            resizer.current?.destroy();
        };
    }, [
        controlPosition,
        minWidth,
        minHeight,
        maxWidth,
        maxHeight,
        keepAspectRatio,
        onResizeStart,
        onResize,
        onResizeEnd,
        shouldResize,
    ]);
    const positionClassNames = controlPosition.split('-');
    return (jsx("div", { className: cc(['react-flow__resize-control', 'nodrag', ...positionClassNames, variant, className]), ref: resizeControlRef, style: {
            ...style,
            scale,
            ...(color && { [isHandleControl ? 'backgroundColor' : 'borderColor']: color }),
        }, children: children }));
}
/**
 * To create your own resizing UI, you can use the `NodeResizeControl` component where you can pass children (such as icons).
 * @public
 *
 */
memo(ResizeControl);

/** Plan one vertical lane for each source type in the gutters where its edges turn. */
function planRouting(columns, edges) {
    var columnOf = {};
    columns.forEach(function (c, i) { return c.forEach(function (id) { return (columnOf[id] = i); }); });
    var sets = Array.from({ length: columns.length + 1 }, function () { return new Set(); });
    var transit = new Set();
    edges.forEach(function (e) {
        var a = columnOf[e.source];
        var b = columnOf[e.target];
        if (a === undefined || b === undefined)
            return;
        sets[a + 1].add(e.source);
        sets[b].add(e.source);
        if (b !== a + 1)
            transit.add(e.source);
    });
    return { columnOf: columnOf, gutters: sets.map(function (s) { return Array.from(s); }), transit: Array.from(transit) };
}
/** Crossing-reduction sweeps followed by local swaps and moves within each group. */
function optimizeColumns(initial, groups, heights, nodes, edges, capacity, gapY, nodeWidth, gapX) {
    var cols = initial.map(function (c) { return c.slice(); });
    if (!edges.length)
        return cols;
    var byId = new Map(nodes.map(function (n) { return [n.id, n]; }));
    var col = new Map();
    var yy = new Map();
    cols.forEach(function (c, i) { return c.forEach(function (id) { return col.set(id, i); }); });
    var unique = new Map();
    edges.forEach(function (e) {
        if (e.source !== e.target && col.has(e.source) && col.has(e.target))
            unique.set(e.source + '\u0000' + e.target, e);
    });
    var es = Array.from(unique.values());
    var incident = new Map();
    es.forEach(function (e, i) {
        [e.source, e.target].forEach(function (id) {
            if (!incident.has(id))
                incident.set(id, []);
            incident.get(id).push(i);
        });
    });
    var size = function (id) { var _a; return (_a = heights[id]) !== null && _a !== void 0 ? _a : 96; };
    var compareSize = function (a, b) {
        var _a, _b, _c, _d;
        var dh = size(b) - size(a);
        if (dh)
            return dh;
        var na = byId.get(a);
        var nb = byId.get(b);
        var df = ((_b = (_a = nb === null || nb === void 0 ? void 0 : nb.fieldCount) !== null && _a !== void 0 ? _a : nb === null || nb === void 0 ? void 0 : nb.memberCount) !== null && _b !== void 0 ? _b : 0) - ((_d = (_c = na === null || na === void 0 ? void 0 : na.fieldCount) !== null && _c !== void 0 ? _c : na === null || na === void 0 ? void 0 : na.memberCount) !== null && _d !== void 0 ? _d : 0);
        return df || ((na === null || na === void 0 ? void 0 : na.label) || (na === null || na === void 0 ? void 0 : na.ref) || a).localeCompare((nb === null || nb === void 0 ? void 0 : nb.label) || (nb === null || nb === void 0 ? void 0 : nb.ref) || b);
    };
    var columnHeight = function (c) { return c.reduce(function (sum, id) { return sum + size(id); }, 0) + Math.max(0, c.length - 1) * gapY; };
    var refresh = function () {
        cols.forEach(function (c, i) {
            var y = 0;
            c.forEach(function (id) {
                col.set(id, i);
                yy.set(id, y + size(id) / 2);
                y += size(id) + gapY;
            });
        });
    };
    refresh();
    var orient = function (a, b, c) { return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x); };
    var line = function (e) { return [
        { x: col.get(e.source) * (nodeWidth + gapX) + nodeWidth, y: yy.get(e.source) },
        { x: col.get(e.target) * (nodeWidth + gapX), y: yy.get(e.target) }
    ]; };
    var crosses = function (a, b) {
        var o1 = orient(a[0], a[1], b[0]);
        var o2 = orient(a[0], a[1], b[1]);
        var o3 = orient(b[0], b[1], a[0]);
        var o4 = orient(b[0], b[1], a[1]);
        return o1 * o2 < 0 && o3 * o4 < 0;
    };
    // Score only edges affected by a candidate change, plus exchanges across columns.
    var score = function (affected) {
        var lines = es.map(line);
        var selected = new Set(affected);
        var crossings = 0;
        var distance = 0;
        var sizePenalty = 0;
        affected.forEach(function (i) {
            var e = es[i];
            distance += Math.abs(col.get(e.source) - col.get(e.target));
            for (var j = 0; j < es.length; j++) {
                if (i === j || es[j].source === e.source)
                    continue;
                if (selected.has(j) && j < i)
                    continue;
                if (crosses(lines[i], lines[j]))
                    crossings++;
            }
        });
        cols.forEach(function (left, i) {
            cols.forEach(function (right, j) {
                if (j <= i || groups[i] !== groups[j])
                    return;
                left.forEach(function (a) { return right.forEach(function (b) {
                    if (compareSize(a, b) > 0)
                        sizePenalty++;
                }); });
            });
        });
        return [crossings, distance, sizePenalty];
    };
    var better = function (a, b) {
        for (var i = 0; i < a.length; i++) {
            if (a[i] !== b[i])
                return a[i] < b[i];
        }
        return false;
    };
    var affectedBy = function (ids) {
        var out = new Set();
        ids.forEach(function (id) { var _a; return ((_a = incident.get(id)) !== null && _a !== void 0 ? _a : []).forEach(function (i) { return out.add(i); }); });
        return Array.from(out);
    };
    var full = function () { return es.map(function (_, i) { return i; }); };
    var neighbors = function (id, direction) {
        var _a;
        var out = [];
        ((_a = incident.get(id)) !== null && _a !== void 0 ? _a : []).forEach(function (i) {
            var e = es[i];
            var other = e.source === id ? e.target : e.source;
            var c = col.get(id);
            var o = col.get(other);
            if (direction === 0 || (direction > 0 ? o < c : o > c))
                out.push(other);
            else if (o === c)
                out.push(other);
        });
        return out;
    };
    var _loop_1 = function (sweep) {
        var direction = sweep % 2 === 0 ? 1 : -1;
        var order = cols.map(function (_, i) { return i; });
        if (direction < 0)
            order.reverse();
        order.forEach(function (ci) {
            refresh();
            var c = cols[ci];
            var values = new Map();
            var desired = new Map();
            c.forEach(function (id) {
                var ns = neighbors(id, sweep < 2 ? direction : 0);
                if (!ns.length) {
                    values.set(id, yy.get(id));
                    return;
                }
                var ys = ns.map(function (n) { return yy.get(n); }).sort(function (a, b) { return a - b; });
                var mid = Math.floor(ys.length / 2);
                var median = ys.length % 2 ? ys[mid] : (ys[mid - 1] + ys[mid]) / 2;
                var bary = ys.reduce(function (a, b) { return a + b; }, 0) / ys.length;
                values.set(id, (median + bary) / 2);
                desired.set(id, ns.reduce(function (sum, n) { return sum + col.get(n); }, 0) / ns.length);
            });
            var before = full();
            var previousScore = score(before);
            var previous = c.slice();
            c.sort(function (a, b) {
                var d = values.get(a) - values.get(b);
                return Math.abs(d) > 0.001 ? d : compareSize(a, b);
            });
            refresh();
            var nextScore = score(before);
            // Keep distance as an additional ordering signal, but never retain more crossings.
            if (nextScore[0] > previousScore[0]) {
                cols[ci] = previous;
                refresh();
            }
        });
        // Try assigning a type to the sub-column nearest the average column of its neighbors.
        var ids = Array.from(col.keys());
        ids.forEach(function (id) {
            var ns = neighbors(id, 0);
            if (!ns.length)
                return;
            var from = col.get(id);
            var avg = ns.reduce(function (sum, n) { return sum + col.get(n); }, 0) / ns.length;
            var to = from;
            cols.forEach(function (_, j) {
                if (groups[j] === groups[from] && Math.abs(j - avg) < Math.abs(to - avg))
                    to = j;
            });
            if (to === from || cols[from].length <= 1)
                return;
            if (columnHeight(cols[to]) + size(id) + (cols[to].length ? gapY : 0) > capacity)
                return;
            var affected = affectedBy([id]);
            var before = score(affected);
            var oldFrom = cols[from].slice();
            var oldTo = cols[to].slice();
            cols[from] = cols[from].filter(function (x) { return x !== id; });
            var ys = ns.map(function (n) { return yy.get(n); });
            var y = ys.reduce(function (a, b) { return a + b; }, 0) / ys.length;
            var at = cols[to].findIndex(function (x) { return yy.get(x) > y; });
            if (at < 0)
                at = cols[to].length;
            cols[to].splice(at, 0, id);
            refresh();
            if (!better(score(affected), before)) {
                cols[from] = oldFrom;
                cols[to] = oldTo;
                refresh();
            }
        });
    };
    for (var sweep = 0; sweep < 4; sweep++) {
        _loop_1(sweep);
    }
    var budget = 4500;
    for (var pass = 0; pass < 3 && budget > 0; pass++) {
        var changed = false;
        for (var a = 0; a < cols.length && budget > 0; a++) {
            for (var b = a; b < cols.length && budget > 0; b++) {
                if (groups[a] !== groups[b])
                    continue;
                for (var i = 0; i < cols[a].length && budget > 0; i++) {
                    for (var j = a === b ? i + 1 : 0; j < cols[b].length && budget > 0; j++) {
                        var x = cols[a][i];
                        var y = cols[b][j];
                        if (a !== b) {
                            var delta = size(y) - size(x);
                            if (columnHeight(cols[a]) + delta > capacity || columnHeight(cols[b]) - delta > capacity)
                                continue;
                        }
                        var affected = affectedBy([x, y]);
                        if (!affected.length) {
                            // Unconnected types: use size only to place larger types in the leftmost sub-column.
                            if (a !== b && compareSize(x, y) > 0) {
                                cols[a][i] = y;
                                cols[b][j] = x;
                                refresh();
                                changed = true;
                            }
                            continue;
                        }
                        budget--;
                        var before = score(affected);
                        cols[a][i] = y;
                        cols[b][j] = x;
                        refresh();
                        if (better(score(affected), before))
                            changed = true;
                        else {
                            cols[a][i] = x;
                            cols[b][j] = y;
                            refresh();
                        }
                    }
                }
            }
        }
        if (!changed)
            break;
    }
    return cols;
}
var TRACK_GAP = 12;
function assignLanes(plan, gutterBounds, orderY) {
    var lanes = new Map();
    plan.gutters.forEach(function (sources, g) {
        var sorted = sources.slice().sort(function (a, b) { var _a, _b; return ((_a = orderY[a]) !== null && _a !== void 0 ? _a : 0) - ((_b = orderY[b]) !== null && _b !== void 0 ? _b : 0) || a.localeCompare(b); });
        var _a = gutterBounds[g], left = _a.left, right = _a.right;
        sorted.forEach(function (source, i) {
            lanes.set(g + '\u0000' + source, left + ((right - left) * (i + 1)) / (sorted.length + 1));
        });
    });
    return lanes;
}
/**
 * Orthogonal routes. Each source owns its vertical lanes and its horizontal transit track.
 * Incoming ends are separated on the left side of each target.
 */
function computeRoutes(rects, edges, plan, lanes, trackTop) {
    var byId = new Map(rects.map(function (r) { return [r.id, r]; }));
    var paths = {};
    var used = [];
    var valid = edges.filter(function (e) { return byId.has(e.source) && byId.has(e.target); });
    var lane = function (g, source) { return lanes.get(g + '\u0000' + source); };
    var sourceY = function (e) {
        var _a;
        var s = byId.get(e.source);
        return s.y + ((_a = e.sourceOffset) !== null && _a !== void 0 ? _a : s.h / 2);
    };
    valid.forEach(function (e) {
        var s = byId.get(e.source);
        var out = lane(plan.columnOf[e.source] + 1, e.source);
        used.push({ y: sourceY(e), a: s.x + s.w, b: out, source: e.source, kind: 'source' });
    });
    var tracks = new Map();
    var transitBySource = new Map();
    valid.forEach(function (e) {
        if (plan.columnOf[e.target] !== plan.columnOf[e.source] + 1) {
            if (!transitBySource.has(e.source))
                transitBySource.set(e.source, []);
            transitBySource.get(e.source).push(e);
        }
    });
    var crossedColumns = function (e) {
        var a = plan.columnOf[e.source];
        var b = plan.columnOf[e.target];
        var out = new Set();
        if (b > a + 1) {
            for (var c = a + 1; c < b; c++)
                out.add(c);
        }
        else {
            for (var c = b; c <= a; c++)
                out.add(c);
        }
        return out;
    };
    var bottom = rects.reduce(function (max, r) { return Math.max(max, r.y + r.h); }, trackTop);
    var fallback = bottom + 18;
    var horizontalConflict = function (y, a, b, source, separation) {
        return used.some(function (h) { return h.source !== source && Math.abs(h.y - y) < separation &&
            Math.min(Math.max(a, b), h.b) - Math.max(Math.min(a, b), h.a) > -1; });
    };
    var chooseTrack = function (source, list) {
        var crossed = new Set();
        list.forEach(function (e) { return crossedColumns(e).forEach(function (c) { return crossed.add(c); }); });
        var obstacles = rects.filter(function (r) { return crossed.has(plan.columnOf[r.id]); });
        var candidates = new Set();
        list.forEach(function (e) {
            var t = byId.get(e.target);
            candidates.add(sourceY(e));
            candidates.add(t.y + t.h / 2);
        });
        obstacles.forEach(function (r) {
            candidates.add(r.y - 8);
            candidates.add(r.y - 14);
            candidates.add(r.y - 20);
            candidates.add(r.y - 27);
            candidates.add(r.y + r.h + 12);
        });
        var best = null;
        Array.from(candidates).forEach(function (y) {
            if (y < trackTop - 20)
                return;
            if (obstacles.some(function (r) { return y > r.y - 6 && y < r.y + r.h + 10; }))
                return;
            var cost = 0;
            for (var _i = 0, list_1 = list; _i < list_1.length; _i++) {
                var e = list_1[_i];
                var a = plan.columnOf[e.source];
                var b = plan.columnOf[e.target];
                if (horizontalConflict(y, lane(a + 1, source), lane(b, source), source, 5))
                    return;
                var t = byId.get(e.target);
                cost += Math.abs(y - sourceY(e)) + Math.abs(y - (t.y + t.h / 2));
            }
            if (!best || cost < best.cost)
                best = { y: y, cost: cost };
        });
        return best;
    };
    transitBySource.forEach(function (list, source) {
        var common = chooseTrack(source, list);
        var individual = list.map(function (e) { return chooseTrack(source, [e]); });
        var individualCost = individual.reduce(function (sum, c) { return sum + (c ? c.cost : 100000); }, 0);
        var useCommon = common && common.cost <= individualCost * 1.35 + 160;
        list.forEach(function (e, i) {
            var _a;
            var chosen = useCommon ? common.y : (_a = individual[i]) === null || _a === void 0 ? void 0 : _a.y;
            if (chosen === undefined) {
                chosen = fallback;
                fallback += TRACK_GAP;
            }
            // Individual choices for the same source can overlap the ranges differently;
            // reserve each one and verify against previously reserved segments.
            var a = plan.columnOf[e.source];
            var b = plan.columnOf[e.target];
            var out = lane(a + 1, source);
            var inn = lane(b, source);
            tracks.set(e.id, chosen);
            used.push({ y: chosen, a: Math.min(out, inn), b: Math.max(out, inn), source: source, kind: 'transit' });
        });
    });
    var incoming = new Map();
    valid.forEach(function (e) {
        if (!incoming.has(e.target))
            incoming.set(e.target, []);
        var list = incoming.get(e.target);
        if (list.indexOf(e.source) < 0)
            list.push(e.source);
    });
    var ports = new Map();
    var conflicts = function (y, a, b, source) {
        return used.some(function (h) { return h.source !== source && Math.abs(h.y - y) < 2 && Math.min(Math.max(a, b), h.b) - Math.max(Math.min(a, b), h.a) > 0.5; });
    };
    incoming.forEach(function (sources, target) {
        var t = byId.get(target);
        sources.sort(function (a, b) { return byId.get(a).y - byId.get(b).y || a.localeCompare(b); });
        sources.forEach(function (source, i) {
            var inn = lane(plan.columnOf[target], source);
            var preferred = t.y + (t.h * (i + 1)) / (sources.length + 1);
            var candidates = [preferred];
            for (var y = t.y + 10; y <= t.y + t.h - 10; y += 3)
                candidates.push(y);
            candidates.sort(function (a, b) { return Math.abs(a - preferred) - Math.abs(b - preferred); });
            var chosen = candidates.find(function (y) { return !conflicts(y, inn, t.x, source); });
            if (chosen === undefined)
                chosen = preferred;
            ports.set(target + '\u0000' + source, chosen);
            used.push({ y: chosen, a: inn, b: t.x, source: source, kind: 'target' });
        });
    });
    valid.forEach(function (e) {
        var a = plan.columnOf[e.source];
        var b = plan.columnOf[e.target];
        var t = byId.get(e.target);
        var out = lane(a + 1, e.source);
        var inn = lane(b, e.source);
        var ty = ports.get(e.target + '\u0000' + e.source);
        var tail = [];
        if (b !== a + 1) {
            var track = tracks.get(e.id);
            tail.push({ x: out, y: track }, { x: inn, y: track });
        }
        tail.push({ x: inn, y: ty }, { x: t.x, y: ty });
        paths[e.id] = { outX: out, tail: tail };
    });
    return { paths: paths };
}

/*
 * Loads React Flow's stylesheet the same way the workflow plugin does: the build copies
 * @xyflow/react/dist/style.css next to the bundle as react-flow.css, and a <link> is added once.
 * A small critical block keeps the canvas sized and themed even before the stylesheet arrives.
 */
var STYLES_ID = 'contentmodel-react-flow-styles';
var CRITICAL_ID = 'contentmodel-react-flow-critical';
function criticalCss(canvasBg) {
    return "\n.contentmodel-flow-canvas .react-flow { width: 100%; height: 100%; position: relative; overflow: hidden; background: ".concat(canvasBg, "; }\n.contentmodel-flow-canvas .react-flow__container { position: absolute; width: 100%; height: 100%; top: 0; left: 0; }\n.contentmodel-flow-canvas .react-flow__viewport { z-index: 2; pointer-events: none; }\n.contentmodel-flow-canvas .react-flow__renderer { position: relative; z-index: 4; }\n.contentmodel-flow-canvas .react-flow__pane { z-index: 1; cursor: grab; }\n.contentmodel-flow-canvas .react-flow__nodes { pointer-events: none; }\n.contentmodel-flow-canvas .react-flow__node { pointer-events: all; cursor: pointer; }\n.contentmodel-flow-canvas .react-flow__edges { z-index: 5; }\n.contentmodel-flow-canvas .react-flow__edge-path { stroke-width: 2px; }\n");
}
function useReactFlowStyles(siteId) {
    var theme = useTheme$1();
    useEffect(function () {
        var style = document.getElementById(CRITICAL_ID);
        if (!style) {
            style = document.createElement('style');
            style.id = CRITICAL_ID;
            document.head.appendChild(style);
        }
        style.textContent = criticalCss(theme.palette.background.default);
        // Studio serves plugin files per project from /studio/1/plugin/{siteId}/file/{pluginId}/...
        // (the workflow plugin's stylesheet is requested from that URL; /studio/static-assets/plugins/... returns 404).
        var href = siteId
            ? "/studio/1/plugin/".concat(encodeURIComponent(siteId), "/file/org.rd.plugin.contentmodel/apps/contentmodel/react-flow.css")
            : '/studio/static-assets/plugins/org/rd/plugin/contentmodel/apps/contentmodel/react-flow.css';
        if (!document.getElementById(STYLES_ID)) {
            var link = document.createElement('link');
            link.id = STYLES_ID;
            link.rel = 'stylesheet';
            link.href = href;
            document.head.appendChild(link);
        }
    }, [siteId, theme.palette.background.default]);
}

var NODE_WIDTH = 304;
var NODE_MIN_HEIGHT = 96;
var HEADER_HEIGHT = 86;
var SECTION_HEADER_HEIGHT = 24;
var ROW_HEIGHT = 28;
var BODY_PADDING = 14;
var GAP_X = 140;
var GAP_Y = 36;
function expandMembers(members, fieldsById, fragmentsById, indent, prefix, seenFragments, seenRepeats) {
    var rows = [];
    members.forEach(function (m, idx) {
        var _a, _b, _c;
        var key = prefix + '-' + idx + '-' + m.kind + '-' + m.ref;
        if (m.kind === 'fragment') {
            var fr = fragmentsById.get(m.ref);
            rows.push({
                kind: 'fragment-header',
                key: key,
                handleId: 'frag:' + m.ref + ':' + idx,
                fragmentId: m.ref,
                label: (fr === null || fr === void 0 ? void 0 : fr.label) || m.ref,
                indent: indent
            });
            if (fr && !seenFragments.has(fr.id)) {
                var nextSeen = new Set(seenFragments);
                nextSeen.add(fr.id);
                rows.push.apply(rows, expandMembers((_a = fr.members) !== null && _a !== void 0 ? _a : [], fieldsById, fragmentsById, indent + 1, key, nextSeen, seenRepeats));
            }
        }
        else {
            var f = fieldsById.get(m.ref);
            var controlId = m.control || (f === null || f === void 0 ? void 0 : f.control) || 'input';
            var isOverridden = !!(m.control && f && m.control !== f.control);
            var isRef = controlId === 'node-selector';
            rows.push({
                kind: 'field',
                key: key,
                handleId: 'field:' + m.ref + ':' + idx,
                fieldId: m.ref,
                label: (f === null || f === void 0 ? void 0 : f.label) || m.ref,
                controlId: controlId,
                controlLabel: getControlSpec(controlId).label,
                isOverridden: isOverridden,
                indent: indent,
                isReference: isRef,
                allowedTypes: (_b = f === null || f === void 0 ? void 0 : f.allowedTypes) !== null && _b !== void 0 ? _b : [],
                itemMode: f === null || f === void 0 ? void 0 : f.itemMode
            });
            if (f && f.control === 'repeat' && !seenRepeats.has(f.id)) {
                var nextRep = new Set(seenRepeats);
                nextRep.add(f.id);
                rows.push.apply(rows, expandMembers((_c = f.members) !== null && _c !== void 0 ? _c : [], fieldsById, fragmentsById, indent + 1, key, seenFragments, nextRep));
            }
        }
    });
    return rows;
}
function buildSectionsForNode(n, model, fieldsById, fragmentsById) {
    var _a, _b, _c;
    if (n.kind === 'type') {
        var t = ((_a = model.types) !== null && _a !== void 0 ? _a : []).find(function (x) { return x.id === n.ref; });
        if (!t)
            return [];
        return ((_b = t.sections) !== null && _b !== void 0 ? _b : []).map(function (sec, sIdx) {
            var _a;
            return ({
                title: sec.title || 'Section ' + (sIdx + 1),
                rows: expandMembers((_a = sec.members) !== null && _a !== void 0 ? _a : [], fieldsById, fragmentsById, 0, 's' + sIdx, new Set(), new Set())
            });
        });
    }
    if (n.kind === 'fragment') {
        var fr = fragmentsById.get(n.ref);
        if (!fr)
            return [];
        return [
            {
                rows: expandMembers((_c = fr.members) !== null && _c !== void 0 ? _c : [], fieldsById, fragmentsById, 0, 'fr', new Set([fr.id]), new Set())
            }
        ];
    }
    return [];
}
function estimateNodeHeight(sections) {
    var rowCount = 0;
    var secHeaders = 0;
    for (var _i = 0, sections_1 = sections; _i < sections_1.length; _i++) {
        var s = sections_1[_i];
        if (s.title)
            secHeaders += 1;
        rowCount += s.rows.length;
    }
    if (rowCount === 0 && secHeaders === 0)
        return NODE_MIN_HEIGHT;
    return HEADER_HEIGHT + secHeaders * SECTION_HEADER_HEIGHT + rowCount * ROW_HEIGHT + BODY_PADDING;
}
var ModelNode = function (_a) {
    var _b, _c, _d, _e, _f;
    var data = _a.data, selected = _a.selected;
    var theme = useTheme$1();
    var d = data;
    var n = d.node;
    var sections = d.showFields === false ? [] : (_b = d.sections) !== null && _b !== void 0 ? _b : [];
    var accent = (_c = d.color) !== null && _c !== void 0 ? _c : (n.kind === 'fragment'
        ? theme.palette.secondary.main
        : n.kind === 'external'
            ? theme.palette.grey[500]
            : n.objectType === 'component'
                ? theme.palette.info.main
                : theme.palette.primary.main);
    return (jsxs(Fragment, { children: [jsx(Handle, { type: "target", position: Position.Left, isConnectable: false, style: { width: 8, height: 8, left: -4, right: 'auto', background: accent, border: '2px solid ' + theme.palette.background.paper } }), jsxs("div", { className: "contentmodel-node", style: {
                    width: NODE_WIDTH,
                    minHeight: NODE_MIN_HEIGHT,
                    boxSizing: 'border-box',
                    borderRadius: 12,
                    border: '2px ' + (n.kind === 'fragment' ? 'dashed' : 'solid') + ' ' + (selected ? theme.palette.primary.main : theme.palette.divider),
                    borderTop: '6px solid ' + (n.hasErrors ? theme.palette.error.main : accent),
                    background: theme.palette.background.paper,
                    color: theme.palette.text.primary,
                    boxShadow: theme.shadows[2],
                    overflow: 'visible'
                }, children: [jsxs("div", { className: "contentmodel-node-header", onClick: function (e) {
                            e.stopPropagation();
                            d.onOpenHeader(n);
                        }, style: {
                            padding: '10px 14px 8px',
                            cursor: n.kind === 'external' ? 'default' : 'pointer',
                            borderBottom: sections.length > 0 ? '1px solid ' + theme.palette.divider : undefined
                        }, children: [jsx(Typography, { variant: "subtitle1", fontWeight: 700, noWrap: true, children: n.label }), jsx(Typography, { variant: "caption", color: "text.secondary", noWrap: true, component: "div", children: n.ref }), jsxs("div", { style: { display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }, children: [jsx(Chip, { size: "small", label: n.kind === 'type' ? (_d = n.objectType) !== null && _d !== void 0 ? _d : 'type' : n.kind }), n.kind === 'type' && jsx(Chip, { size: "small", variant: "outlined", label: ((_e = n.fieldCount) !== null && _e !== void 0 ? _e : 0) + ' fields' }), n.kind === 'fragment' && jsx(Chip, { size: "small", variant: "outlined", label: ((_f = n.memberCount) !== null && _f !== void 0 ? _f : 0) + ' members' }), n.hasErrors && jsx(Chip, { size: "small", color: "error", label: "errors" })] })] }), sections.length > 0 && (jsx("div", { style: { padding: '6px 0 8px' }, children: sections.map(function (sec, sIdx) { return (jsxs("div", { style: { marginTop: sIdx > 0 ? 4 : 0 }, children: [sec.title && (jsx("div", { style: {
                                        padding: '3px 14px 2px',
                                        fontSize: 10,
                                        fontWeight: 700,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.06em',
                                        color: theme.palette.text.secondary,
                                        background: theme.palette.action.hover
                                    }, children: sec.title })), sec.rows.map(function (row) {
                                    var padLeft = 14 + row.indent * 14;
                                    if (row.kind === 'fragment-header') {
                                        return (jsxs("div", { onClick: function (e) {
                                                e.stopPropagation();
                                                d.onOpenFragment(row.fragmentId);
                                            }, style: {
                                                position: 'relative',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                                gap: 8,
                                                padding: '3px 14px 3px ' + padLeft + 'px',
                                                cursor: 'pointer',
                                                borderLeft: '3px dashed ' + theme.palette.secondary.main,
                                                background: theme.palette.action.selected
                                            }, children: [jsxs(Typography, { variant: "caption", fontWeight: 600, color: "secondary", noWrap: true, children: ["Fragment: ", row.label] }), jsx(Handle, { type: "source", position: Position.Right, id: row.handleId, isConnectable: false, style: {
                                                        width: 8,
                                                        height: 8,
                                                        left: 'auto',
                                                        right: -7,
                                                        background: theme.palette.secondary.main,
                                                        border: '2px solid ' + theme.palette.background.paper
                                                    } })] }, row.key));
                                    }
                                    return (jsxs("div", { className: "contentmodel-field-row", "data-field-id": row.fieldId, onClick: function (e) {
                                            e.stopPropagation();
                                            d.onOpenField(row.fieldId);
                                        }, style: {
                                            position: 'relative',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            gap: 8,
                                            minHeight: ROW_HEIGHT,
                                            padding: '2px 14px 2px ' + padLeft + 'px',
                                            cursor: 'pointer',
                                            borderBottom: '1px solid ' + theme.palette.divider,
                                            borderLeft: row.indent > 0 ? '2px solid ' + theme.palette.divider : undefined
                                        }, children: [jsx(Typography, { variant: "body2", noWrap: true, sx: { fontSize: '0.8rem', fontWeight: row.controlId === 'repeat' ? 600 : 400 }, children: row.label }), jsxs(Typography, { variant: "caption", color: "text.secondary", noWrap: true, sx: { fontSize: '0.7rem', flexShrink: 0 }, children: [row.controlLabel, row.isOverridden ? " · override" : ""] }), row.isReference && (jsx(Handle, { type: "source", position: Position.Right, id: row.handleId, isConnectable: false, style: {
                                                    width: 9,
                                                    height: 9,
                                                    left: 'auto',
                                                    right: -7,
                                                    background: theme.palette.primary.main,
                                                    border: '2px solid ' + theme.palette.background.paper
                                                } }))] }, row.key));
                                })] }, sIdx)); }) }))] }), jsx(Handle, { type: "source", position: Position.Right, id: "node-out", isConnectable: false, style: d.showFields === false
                    ? { width: 8, height: 8, left: 'auto', right: -4, background: accent, border: '2px solid ' + theme.palette.background.paper }
                    : { opacity: 0 } })] }));
};
var COLUMN_GAP = 120;
var SUBCOLUMN_GAP = 96;
var HEADER_SPACE = 56;
var GROUP_PAD = 16;
var READABLE_MIN_ZOOM = 0.6;
/** Shared column height limit: two visible canvas heights, allowing one full vertical scroll at zoom 1. */
var WRAP_FACTOR = 2;
var SHOW_FIELDS_KEY = 'contentmodel.diagram.showFields';
function columnOf(n) {
    if (n.kind === 'fragment')
        return { key: 'fragments', label: 'Fragments', order: 3 };
    var ref = n.ref || '';
    if (ref === '/taxonomy' || ref.startsWith('/taxonomy/') || n.objectType === 'taxonomy')
        return { key: 'taxonomy', label: 'Taxonomy', order: 2 };
    if (n.objectType === 'page' || ref.startsWith('/page/'))
        return { key: 'pages', label: 'Pages', order: 0 };
    if (n.objectType === 'component' || ref.startsWith('/component/'))
        return { key: 'components', label: 'Components', order: 1 };
    var ot = n.objectType || 'other';
    return { key: 'other:' + ot, label: ot.charAt(0).toUpperCase() + ot.slice(1), order: 4 };
}
function nodeSize(n, heightsById) {
    var _a;
    return (_a = heightsById[n.id]) !== null && _a !== void 0 ? _a : NODE_MIN_HEIGHT;
}
/**
 * Split nodes (already sorted largest first) into k contiguous runs, keeping that order, so the tallest
 * run is as short as possible. Contiguous runs keep the biggest nodes in the leftmost sub-column.
 */
function splitBalanced(ids, heightsById, k) {
    var n = ids.length;
    if (k <= 1 || n <= 1)
        return [ids];
    k = Math.min(k, n);
    var h = ids.map(function (id) { var _a; return ((_a = heightsById[id]) !== null && _a !== void 0 ? _a : NODE_MIN_HEIGHT) + GAP_Y; });
    var prefix = [0];
    h.forEach(function (v) { return prefix.push(prefix[prefix.length - 1] + v); });
    var sum = function (a, b) { return prefix[b] - prefix[a]; };
    var dp = Array.from({ length: k + 1 }, function () { return new Array(n + 1).fill(Infinity); });
    var cut = Array.from({ length: k + 1 }, function () { return new Array(n + 1).fill(0); });
    for (var i_1 = 1; i_1 <= n; i_1++)
        dp[1][i_1] = sum(0, i_1);
    for (var j = 2; j <= k; j++) {
        for (var i_2 = j; i_2 <= n; i_2++) {
            for (var m = j - 1; m < i_2; m++) {
                var v = Math.max(dp[j - 1][m], sum(m, i_2));
                if (v < dp[j][i_2]) {
                    dp[j][i_2] = v;
                    cut[j][i_2] = m;
                }
            }
        }
    }
    var runs = [];
    var i = n;
    for (var j = k; j >= 1; j--) {
        var m = j === 1 ? 0 : cut[j][i];
        runs.unshift(ids.slice(m, i));
        i = m;
    }
    return runs;
}
/**
 * Groups by object type, left to right: Pages, Components, Taxonomy, then other object types, then fragments.
 * Groups wrap into sub-columns at the shared column height. Within each group, ordering minimizes crossings;
 * size breaks ties. Gutters widen as needed to give each source type its own lane.
 */
function columnLayout(nodes, heightsById, viewportHeight, edges) {
    if (heightsById === void 0) { heightsById = {}; }
    if (viewportHeight === void 0) { viewportHeight = 800; }
    if (edges === void 0) { edges = []; }
    // Left-to-right dependency layering: assign each node to the longest-path layer from roots
    // so every non-cyclic edge runs left to right into a later column, adding columns as needed.
    var idSet = new Set(nodes.map(function (n) { return n.id; }));
    var incoming = new Map();
    var outgoing = new Map();
    nodes.forEach(function (n) {
        incoming.set(n.id, new Set());
        outgoing.set(n.id, new Set());
    });
    edges.forEach(function (e) {
        if (e.source !== e.target && idSet.has(e.source) && idSet.has(e.target)) {
            outgoing.get(e.source).add(e.target);
            incoming.get(e.target).add(e.source);
        }
    });
    var layerOf = new Map();
    var visiting = new Set();
    var computeLayer = function (id) {
        var _a;
        if (layerOf.has(id))
            return layerOf.get(id);
        if (visiting.has(id))
            return 0; // cycle guard
        visiting.add(id);
        var maxParent = -1;
        (_a = incoming.get(id)) === null || _a === void 0 ? void 0 : _a.forEach(function (src) {
            maxParent = Math.max(maxParent, computeLayer(src));
        });
        visiting.delete(id);
        var l = maxParent + 1;
        layerOf.set(id, l);
        return l;
    };
    nodes.forEach(function (n) { return computeLayer(n.id); });
    // Separate Pages (and roots) cleanly: if a non-page node has no incoming AND no outgoing edges,
    // place it in a trailing "Standalone" layer so connected hierarchies stay crisp on the left.
    var maxConnectedLayer = nodes.reduce(function (max, n) {
        var _a, _b, _c, _d, _e;
        var connected = ((_b = (_a = incoming.get(n.id)) === null || _a === void 0 ? void 0 : _a.size) !== null && _b !== void 0 ? _b : 0) > 0 || ((_d = (_c = outgoing.get(n.id)) === null || _c === void 0 ? void 0 : _c.size) !== null && _d !== void 0 ? _d : 0) > 0;
        return connected ? Math.max(max, (_e = layerOf.get(n.id)) !== null && _e !== void 0 ? _e : 0) : max;
    }, 0);
    var cols = new Map();
    nodes.forEach(function (n) {
        var _a, _b, _c, _d, _e;
        var connected = ((_b = (_a = incoming.get(n.id)) === null || _a === void 0 ? void 0 : _a.size) !== null && _b !== void 0 ? _b : 0) > 0 || ((_d = (_c = outgoing.get(n.id)) === null || _c === void 0 ? void 0 : _c.size) !== null && _d !== void 0 ? _d : 0) > 0;
        var isPage = n.kind === 'type' && (n.objectType === 'page' || n.ref.startsWith('/page/'));
        var order;
        var key;
        var label;
        if (!connected && !isPage) {
            order = maxConnectedLayer + 1;
            key = 'standalone';
            label = 'Standalone Types';
        }
        else {
            order = (_e = layerOf.get(n.id)) !== null && _e !== void 0 ? _e : 0;
            key = 'layer-' + order;
            label = '';
        }
        if (!cols.has(key))
            cols.set(key, { label: label, order: order, nodes: [] });
        cols.get(key).nodes.push(n);
    });
    // Name each layer by the kinds of types it holds (Pages, Components, Taxonomy), never by depth.
    cols.forEach(function (col, key) {
        if (key === 'standalone')
            return;
        var kinds = Array.from(new Map(col.nodes.map(function (n) {
            var c = columnOf(n);
            return [c.key, c];
        })).values()).sort(function (a, b) { return a.order - b.order; });
        col.label = kinds.map(function (k) { return k.label; }).join(' & ') || 'Types';
    });
    var ordered = Array.from(cols.entries()).sort(function (a, b) { return a[1].order - b[1].order || a[1].label.localeCompare(b[1].label); });
    var tallestNode = nodes.reduce(function (max, n) { return Math.max(max, nodeSize(n, heightsById)); }, 0);
    var limit = Math.max(tallestNode, viewportHeight * WRAP_FACTOR);
    var columns = [];
    var groupIndex = [];
    ordered.forEach(function (_a, gi) {
        var col = _a[1];
        var sorted = col.nodes.slice().sort(function (a, b) {
            var _a, _b, _c, _d;
            // Pages first within Roots, then biggest first
            var pa = a.kind === 'type' && (a.objectType === 'page' || a.ref.startsWith('/page/')) ? 0 : 1;
            var pb = b.kind === 'type' && (b.objectType === 'page' || b.ref.startsWith('/page/')) ? 0 : 1;
            if (pa !== pb)
                return pa - pb;
            var dh = nodeSize(b, heightsById) - nodeSize(a, heightsById);
            if (dh)
                return dh;
            var df = ((_b = (_a = b.fieldCount) !== null && _a !== void 0 ? _a : b.memberCount) !== null && _b !== void 0 ? _b : 0) - ((_d = (_c = a.fieldCount) !== null && _c !== void 0 ? _c : a.memberCount) !== null && _d !== void 0 ? _d : 0);
            if (df)
                return df;
            return (a.label || a.ref).localeCompare(b.label || b.ref);
        });
        var ids = sorted.map(function (n) { return n.id; });
        var stacked = ids.reduce(function (acc, id) { var _a; return acc + ((_a = heightsById[id]) !== null && _a !== void 0 ? _a : NODE_MIN_HEIGHT) + GAP_Y; }, 0) - GAP_Y + HEADER_SPACE;
        var k = stacked > limit && ids.length > 4 ? Math.min(ids.length, Math.ceil(stacked / limit)) : 1;
        splitBalanced(ids, heightsById, k).forEach(function (run) {
            columns.push(run);
            groupIndex.push(gi);
        });
    });
    var initialHeight = columns.reduce(function (max, c) { return Math.max(max, c.reduce(function (sum, id) { var _a; return sum + ((_a = heightsById[id]) !== null && _a !== void 0 ? _a : NODE_MIN_HEIGHT); }, 0) + Math.max(0, c.length - 1) * GAP_Y); }, 0);
    var capacity = Math.max(limit - HEADER_SPACE, initialHeight);
    columns = optimizeColumns(columns, groupIndex, heightsById, nodes, edges, capacity, GAP_Y, NODE_WIDTH, SUBCOLUMN_GAP);
    var plan = planRouting(columns, edges);
    var gutterWidth = plan.gutters.map(function (sources, g) {
        var minimum = g === 0 || g === columns.length
            ? 32
            : groupIndex[g - 1] === groupIndex[g] ? SUBCOLUMN_GAP : COLUMN_GAP;
        return sources.length ? Math.max(minimum, (sources.length + 1) * 12) : minimum;
    });
    var pos = {};
    var headers = [];
    var bands = [];
    var columnBounds = [];
    var trackTop = HEADER_SPACE;
    var nodeTop = HEADER_SPACE;
    var x = gutterWidth[0];
    columns.forEach(function (c, ci) {
        columnBounds.push({ x: x, width: NODE_WIDTH });
        var y = nodeTop;
        c.forEach(function (id) {
            var _a;
            pos[id] = { x: x, y: y };
            y += ((_a = heightsById[id]) !== null && _a !== void 0 ? _a : NODE_MIN_HEIGHT) + GAP_Y;
        });
        x += NODE_WIDTH + gutterWidth[ci + 1];
    });
    ordered.forEach(function (_a, gi) {
        var key = _a[0], col = _a[1];
        var indices = columns.map(function (_, i) { return i; }).filter(function (i) { return groupIndex[i] === gi; });
        if (!indices.length)
            return;
        var first = columnBounds[indices[0]];
        var last = columnBounds[indices[indices.length - 1]];
        var width = last.x + NODE_WIDTH - first.x;
        var tallest = nodeTop;
        indices.forEach(function (i) { return columns[i].forEach(function (id) {
            var _a;
            tallest = Math.max(tallest, pos[id].y + ((_a = heightsById[id]) !== null && _a !== void 0 ? _a : NODE_MIN_HEIGHT));
        }); });
        headers.push({ id: 'col:' + key, label: col.label, x: first.x, width: width, count: col.nodes.length });
        bands.push({
            id: 'band:' + key,
            x: first.x - GROUP_PAD,
            y: -GROUP_PAD,
            width: width + GROUP_PAD * 2,
            height: tallest + GROUP_PAD * 2,
            index: gi
        });
    });
    // Neighbouring columns with the same name share one header.
    for (var i = headers.length - 1; i > 0; i--) {
        var prev = headers[i - 1];
        var cur = headers[i];
        if (prev.label === cur.label) {
            prev.width = cur.x + cur.width - prev.x;
            prev.count += cur.count;
            headers.splice(i, 1);
        }
    }
    var gutterBounds = plan.gutters.map(function (_, g) {
        if (columns.length === 0)
            return { left: 0, right: 32 };
        if (g === 0)
            return { left: 0, right: columnBounds[0].x };
        if (g === columns.length) {
            var left = columnBounds[g - 1].x + NODE_WIDTH;
            return { left: left, right: left + gutterWidth[g] };
        }
        return { left: columnBounds[g - 1].x + NODE_WIDTH, right: columnBounds[g].x };
    });
    var orderY = {};
    nodes.forEach(function (n) { return (orderY[n.id] = pos[n.id].y); });
    var lanes = assignLanes(plan, gutterBounds, orderY);
    var rects = nodes.map(function (n) {
        var _a;
        return ({
            id: n.id, x: pos[n.id].x, y: pos[n.id].y, w: NODE_WIDTH, h: (_a = heightsById[n.id]) !== null && _a !== void 0 ? _a : NODE_MIN_HEIGHT
        });
    });
    var route = computeRoutes(rects, edges, plan, lanes, trackTop);
    return { pos: pos, headers: headers, bands: bands, width: x, route: route };
}
var GroupBandNode = memo(function (_a) {
    var data = _a.data;
    var theme = useTheme$1();
    var d = data;
    return (jsx("div", { className: "contentmodel-group-band", style: {
            width: d.width,
            height: d.height,
            borderRadius: 16,
            background: d.index % 2 === 0 ? theme.palette.action.hover : theme.palette.action.selected,
            border: '1px solid ' + theme.palette.divider,
            pointerEvents: 'none'
        } }));
});
var ColumnHeaderNode = memo(function (_a) {
    var _b;
    var data = _a.data;
    var d = data;
    return (jsx(Box, { sx: { width: (_b = data.width) !== null && _b !== void 0 ? _b : NODE_WIDTH, px: '4px', pb: '4px', borderBottom: 2, borderColor: 'text.secondary', pointerEvents: 'none' }, children: jsxs(Typography, { variant: "subtitle1", fontWeight: 700, children: [d.label, ' ', jsxs(Typography, { component: "span", variant: "caption", color: "text.secondary", children: ["(", d.count, ")"] })] }) }));
});
var NODE_TYPES = { model: memo(ModelNode), columnHeader: ColumnHeaderNode, groupBand: GroupBandNode };
/** Longest-path layering left to right using actual estimated node heights so nodes never overlap. */
function layeredLayout(nodes, edges, heightsById) {
    if (heightsById === void 0) { heightsById = {}; }
    var ids = nodes.map(function (n) { return n.id; });
    var layer = new Map();
    var visiting = new Set();
    var depth = function (id) {
        if (layer.has(id))
            return layer.get(id);
        if (visiting.has(id))
            return 0;
        visiting.add(id);
        var d = 0;
        edges.forEach(function (e) {
            if (e.target === id && e.source !== id && ids.includes(e.source))
                d = Math.max(d, depth(e.source) + 1);
        });
        visiting.delete(id);
        layer.set(id, d);
        return d;
    };
    ids.forEach(depth);
    var columns = new Map();
    ids.forEach(function (id) {
        var _a;
        var l = (_a = layer.get(id)) !== null && _a !== void 0 ? _a : 0;
        if (!columns.has(l))
            columns.set(l, []);
        columns.get(l).push(id);
    });
    var pos = {};
    Array.from(columns.keys())
        .sort(function (a, b) { return a - b; })
        .forEach(function (l) {
        var col = columns.get(l);
        col.sort(function (a, b) {
            var ka = nodes.find(function (n) { return n.id === a; });
            var kb = nodes.find(function (n) { return n.id === b; });
            return (ka.kind + ka.label).localeCompare(kb.kind + kb.label);
        });
        var y = 32;
        col.forEach(function (id) {
            var _a;
            pos[id] = { x: 32 + l * (NODE_WIDTH + GAP_X), y: y };
            y += ((_a = heightsById[id]) !== null && _a !== void 0 ? _a : NODE_MIN_HEIGHT) + GAP_Y;
        });
    });
    return pos;
}
function roundedPath(pts, r) {
    if (r === void 0) { r = 8; }
    if (pts.length < 2)
        return '';
    var d = 'M ' + pts[0].x + ' ' + pts[0].y;
    for (var i = 1; i < pts.length - 1; i++) {
        var p = pts[i];
        var a = pts[i - 1];
        var b = pts[i + 1];
        var d1 = Math.hypot(p.x - a.x, p.y - a.y);
        var d2 = Math.hypot(b.x - p.x, b.y - p.y);
        var rr = Math.min(r, d1 / 2, d2 / 2);
        var p1 = { x: p.x - ((p.x - a.x) / (d1 || 1)) * rr, y: p.y - ((p.y - a.y) / (d1 || 1)) * rr };
        var p2 = { x: p.x + ((b.x - p.x) / (d2 || 1)) * rr, y: p.y + ((b.y - p.y) / (d2 || 1)) * rr };
        d += ' L ' + p1.x + ' ' + p1.y + ' Q ' + p.x + ' ' + p.y + ' ' + p2.x + ' ' + p2.y;
    }
    var last = pts[pts.length - 1];
    d += ' L ' + last.x + ' ' + last.y;
    return d;
}
var GutterEdge = function (_a) {
    var _b;
    var id = _a.id, sourceX = _a.sourceX, sourceY = _a.sourceY, targetX = _a.targetX, targetY = _a.targetY, markerEnd = _a.markerEnd, style = _a.style, label = _a.label, data = _a.data;
    var route = (_b = data === null || data === void 0 ? void 0 : data.route) === null || _b === void 0 ? void 0 : _b.paths[id];
    var d;
    var lx = (sourceX + targetX) / 2;
    var ly = (sourceY + targetY) / 2;
    if (route) {
        var raw_1 = __spreadArray([{ x: sourceX, y: sourceY }, { x: route.outX, y: sourceY }], route.tail, true);
        var pts = raw_1.filter(function (p, i) { return i === 0 || Math.abs(p.x - raw_1[i - 1].x) > 0.01 || Math.abs(p.y - raw_1[i - 1].y) > 0.01; });
        d = roundedPath(pts);
        // label on the longest segment
        var best = -1;
        for (var i = 1; i < pts.length; i++) {
            var len = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
            if (len > best) {
                best = len;
                lx = (pts[i].x + pts[i - 1].x) / 2;
                ly = (pts[i].y + pts[i - 1].y) / 2;
            }
        }
    }
    else {
        d = 'M ' + sourceX + ' ' + sourceY + ' L ' + targetX + ' ' + targetY;
    }
    return jsx(BaseEdge, { id: id, path: d, markerEnd: markerEnd, style: style, label: label, labelX: lx, labelY: ly });
};
var EDGE_TYPES = { gutter: GutterEdge };
function DiagramCanvas(props) {
    var _a, _b;
    var theme = useTheme$1();
    useReactFlowStyles(props.siteId);
    var _c = useState(null), editingFieldId = _c[0], setEditingFieldId = _c[1];
    var _d = useState(function () {
        try {
            var v = window.localStorage.getItem(SHOW_FIELDS_KEY);
            return v === null ? true : v !== 'false';
        }
        catch (_a) {
            return true;
        }
    }), showFields = _d[0], setShowFields = _d[1];
    var _e = useState(800), viewportHeight = _e[0], setViewportHeight = _e[1];
    var changeShowFields = function (on) {
        setShowFields(on);
        try {
            window.localStorage.setItem(SHOW_FIELDS_KEY, String(on));
        }
        catch (_a) {
            /* storage unavailable */
        }
    };
    var graph = (_a = props.model.graph) !== null && _a !== void 0 ? _a : { nodes: [], edges: [] };
    // Use estimated offsets rather than feeding React Flow's nodeLookup back into nodes (which resets measured state).
    var fieldsById = useMemo(function () { var _a; return new Map(((_a = props.model.fields) !== null && _a !== void 0 ? _a : []).map(function (f) { return [f.id, f]; })); }, [props.model.fields]);
    var fragmentsById = useMemo(function () { var _a; return new Map(((_a = props.model.fragments) !== null && _a !== void 0 ? _a : []).map(function (f) { return [f.id, f]; })); }, [props.model.fragments]);
    var _f = useMemo(function () {
        var _a, _b, _c, _d;
        var sectionsByNodeId = {};
        var heightsById = {};
        var nodeIdsByRef = new Map();
        for (var _i = 0, _e = graph.nodes; _i < _e.length; _i++) {
            var n = _e[_i];
            nodeIdsByRef.set(n.kind + ':' + n.ref, n.id);
            if (n.kind === 'type' || n.kind === 'external')
                nodeIdsByRef.set('ref:' + n.ref, n.id);
            var secs = buildSectionsForNode(n, props.model, fieldsById, fragmentsById);
            sectionsByNodeId[n.id] = secs;
            heightsById[n.id] = showFields ? estimateNodeHeight(secs) : NODE_MIN_HEIGHT;
        }
        // Build per-field edges for node-selector/embedded fields, plus fragment usage edges
        var es = [];
        var seenEdgeIds = new Set();
        if (!showFields) {
            var _loop_1 = function (ge) {
                if (!graph.nodes.some(function (n) { return n.id === ge.source; }) || !graph.nodes.some(function (n) { return n.id === ge.target; }))
                    return "continue";
                var eid = 'tt:' + ge.source + '->' + ge.target + ':' + ge.kind;
                if (seenEdgeIds.has(eid))
                    return "continue";
                seenEdgeIds.add(eid);
                var isFrag = ge.kind === 'fragment';
                var color = isFrag ? theme.palette.secondary.main : theme.palette.primary.main;
                es.push({
                    id: eid,
                    source: ge.source,
                    sourceHandle: 'node-out',
                    target: ge.target,
                    type: 'smoothstep',
                    animated: false,
                    style: isFrag ? { stroke: color, strokeDasharray: '6 4' } : { stroke: color },
                    markerEnd: { type: MarkerType.ArrowClosed, color: color }
                });
            };
            // Collapsed nodes: one edge per type-to-type (or fragment) relationship from the graph.
            for (var _f = 0, _g = (_a = graph.edges) !== null && _a !== void 0 ? _a : []; _f < _g.length; _f++) {
                var ge = _g[_f];
                _loop_1(ge);
            }
        }
        for (var _h = 0, _j = showFields ? graph.nodes : []; _h < _j.length; _h++) {
            var n = _j[_h];
            var secs = (_b = sectionsByNodeId[n.id]) !== null && _b !== void 0 ? _b : [];
            for (var _k = 0, secs_1 = secs; _k < secs_1.length; _k++) {
                var sec = secs_1[_k];
                for (var _l = 0, _m = sec.rows; _l < _m.length; _l++) {
                    var row = _m[_l];
                    if (row.kind === 'field' && row.isReference) {
                        for (var _o = 0, _p = row.allowedTypes; _o < _p.length; _o++) {
                            var targetTypeRef = _p[_o];
                            var targetId = (_d = (_c = nodeIdsByRef.get('type:' + targetTypeRef)) !== null && _c !== void 0 ? _c : nodeIdsByRef.get('external:' + targetTypeRef)) !== null && _d !== void 0 ? _d : nodeIdsByRef.get('ref:' + targetTypeRef);
                            if (!targetId)
                                continue;
                            var eid = 'ref:' + n.id + ':' + row.handleId + '->' + targetId;
                            if (seenEdgeIds.has(eid))
                                continue;
                            seenEdgeIds.add(eid);
                            var color = theme.palette.primary.main;
                            es.push({
                                id: eid,
                                source: n.id,
                                sourceHandle: row.handleId,
                                target: targetId,
                                type: 'smoothstep',
                                animated: false,
                                label: row.itemMode === 'embedded' ? row.label + ' (embedded)' : row.label,
                                style: { stroke: color },
                                markerEnd: { type: MarkerType.ArrowClosed, color: color }
                            });
                        }
                    }
                    else if (row.kind === 'fragment-header') {
                        var targetId = nodeIdsByRef.get('fragment:' + row.fragmentId);
                        if (!targetId)
                            continue;
                        var eid = 'frag:' + n.id + ':' + row.handleId + '->' + targetId;
                        if (seenEdgeIds.has(eid))
                            continue;
                        seenEdgeIds.add(eid);
                        var color = theme.palette.secondary.main;
                        es.push({
                            id: eid,
                            source: n.id,
                            sourceHandle: row.handleId,
                            target: targetId,
                            type: 'smoothstep',
                            animated: false,
                            label: 'uses',
                            style: { stroke: color, strokeDasharray: '6 4' },
                            markerEnd: { type: MarkerType.ArrowClosed, color: color }
                        });
                    }
                }
            }
        }
        // Approximate field-handle offsets are replaced by measured offsets after React Flow initializes.
        var offsets = {};
        graph.nodes.forEach(function (n) {
            var _a;
            var y = 6 + HEADER_HEIGHT;
            var secs = showFields ? (_a = sectionsByNodeId[n.id]) !== null && _a !== void 0 ? _a : [] : [];
            secs.forEach(function (sec, si) {
                if (si === 0)
                    y += 6;
                if (sec.title)
                    y += SECTION_HEADER_HEIGHT;
                sec.rows.forEach(function (row) {
                    offsets[n.id + '\u0000' + row.handleId] = y + ROW_HEIGHT / 2;
                    y += ROW_HEIGHT;
                });
                y += 4;
            });
        });
        var layoutEdges = es.map(function (e) {
            var _a, _b, _c;
            var key = e.source + '\u0000' + ((_a = e.sourceHandle) !== null && _a !== void 0 ? _a : '');
            return {
                id: e.id,
                source: e.source,
                target: e.target,
                sourceOffset: (_b = offsets[key]) !== null && _b !== void 0 ? _b : ((_c = heightsById[e.source]) !== null && _c !== void 0 ? _c : NODE_MIN_HEIGHT) / 2
            };
        });
        var layout;
        var layoutWarning = null;
        try {
            layout = columnLayout(graph.nodes, heightsById, viewportHeight, layoutEdges);
            var invalid = graph.nodes.some(function (n) {
                var p = layout.pos[n.id];
                return !p || !Number.isFinite(p.x) || !Number.isFinite(p.y);
            });
            if (invalid)
                throw new Error('Layout produced non-finite node positions');
        }
        catch (err) {
            layoutWarning = 'Routed layout failed (' + (err instanceof Error ? err.message : String(err)) + '); using simple column layout.';
            var fallbackPos = layeredLayout(graph.nodes, graph.edges, heightsById);
            layout = { pos: fallbackPos, headers: [], bands: [], width: 1200, route: { paths: {} } };
        }
        var pos = layout.pos;
        // Give every type its own color; its outgoing lines use the same color. Hues step by the golden
        // angle in layout order so neighbouring types get clearly different colors.
        var colorById = {};
        graph.nodes
            .slice()
            .sort(function (a, b) { var _a, _b, _c, _d, _e, _f, _g, _h; return (((_b = (_a = pos[a.id]) === null || _a === void 0 ? void 0 : _a.x) !== null && _b !== void 0 ? _b : 0) - ((_d = (_c = pos[b.id]) === null || _c === void 0 ? void 0 : _c.x) !== null && _d !== void 0 ? _d : 0)) || (((_f = (_e = pos[a.id]) === null || _e === void 0 ? void 0 : _e.y) !== null && _f !== void 0 ? _f : 0) - ((_h = (_g = pos[b.id]) === null || _g === void 0 ? void 0 : _g.y) !== null && _h !== void 0 ? _h : 0)); })
            .forEach(function (n, i) {
            colorById[n.id] = n.kind === 'external'
                ? theme.palette.grey[500]
                : 'hsl(' + Math.round((i * 137.508) % 360) + ', 70%, ' + (theme.palette.mode === 'dark' ? '62%' : '42%') + ')';
        });
        var ns = graph.nodes.map(function (n) {
            var _a, _b;
            return ({
                id: n.id,
                type: 'model',
                position: (_a = pos[n.id]) !== null && _a !== void 0 ? _a : { x: 0, y: 0 },
                data: {
                    node: n,
                    sections: (_b = sectionsByNodeId[n.id]) !== null && _b !== void 0 ? _b : [],
                    onOpenHeader: function (gn) {
                        if (gn.kind === 'type')
                            props.onOpenType(gn.ref);
                        if (gn.kind === 'fragment')
                            props.onOpenFragment(gn.ref);
                    },
                    onOpenField: function (fid) { return setEditingFieldId(fid); },
                    onOpenFragment: function (frid) { return props.onOpenFragment(frid); },
                    showFields: showFields,
                    color: colorById[n.id]
                },
                draggable: true
            });
        });
        layout.bands.forEach(function (b) {
            ns.push({
                id: b.id,
                type: 'groupBand',
                position: { x: b.x, y: b.y },
                data: { width: b.width, height: b.height, index: b.index },
                draggable: false,
                selectable: false,
                connectable: false,
                zIndex: -2,
                style: { pointerEvents: 'none' }
            });
        });
        layout.headers.forEach(function (h) {
            ns.push({
                id: h.id,
                type: 'columnHeader',
                position: { x: h.x, y: 0 },
                data: { label: h.label, count: h.count, width: h.width },
                draggable: false,
                selectable: false,
                connectable: false
            });
        });
        var hasRoutes = Object.keys(layout.route.paths).length > 0;
        es.forEach(function (e) {
            var _a, _b;
            e.type = hasRoutes ? 'gutter' : 'smoothstep';
            e.zIndex = 0;
            e.data = __assign(__assign({}, ((_a = e.data) !== null && _a !== void 0 ? _a : {})), { route: layout.route });
            var c = colorById[e.source];
            if (c) {
                e.style = __assign(__assign({}, ((_b = e.style) !== null && _b !== void 0 ? _b : {})), { stroke: c, strokeWidth: 2 });
                e.markerEnd = { type: MarkerType.ArrowClosed, color: c };
                e.labelStyle = { fill: c, fontWeight: 600 };
            }
        });
        ns.forEach(function (n) {
            if (n.type === 'model')
                n.zIndex = 2;
        });
        return { computedNodes: ns, computedEdges: es, layoutWarning: layoutWarning };
    }, [graph, props.model, fieldsById, fragmentsById, theme, showFields, viewportHeight]), computedNodes = _f.computedNodes, computedEdges = _f.computedEdges, layoutWarning = _f.layoutWarning;
    var _g = useNodesState(computedNodes), nodes = _g[0], setNodes = _g[1], onNodesChange = _g[2];
    var _h = useEdgesState(computedEdges), edges = _h[0], setEdges = _h[1], onEdgesChange = _h[2];
    useEffect(function () {
        setNodes(computedNodes);
        setEdges(computedEdges);
    }, [computedNodes, computedEdges, setNodes, setEdges]);
    var editingField = editingFieldId ? (_b = fieldsById.get(editingFieldId)) !== null && _b !== void 0 ? _b : null : null;
    var rf = useReactFlow();
    var nodesReady = useNodesInitialized();
    var canvasRef = useRef(null);
    /**
     * Fit the diagram to the available width at a readable zoom and align to the top,
     * so the user scrolls vertically instead.
     */
    var fitNicely = useCallback(function () {
        var el = canvasRef.current;
        if (!el || nodes.length === 0)
            return;
        var bounds = rf.getNodesBounds(nodes);
        var cw = el.clientWidth;
        var ch = el.clientHeight;
        if (!cw || !ch || !bounds.width || !bounds.height)
            return;
        var pad = 16;
        var zoomW = (cw - pad * 2) / bounds.width;
        var zoom = Math.min(1, Math.max(READABLE_MIN_ZOOM, zoomW));
        var x = bounds.width * zoom <= cw - pad * 2
            ? (cw - bounds.width * zoom) / 2 - bounds.x * zoom
            : pad - bounds.x * zoom;
        var y = pad - bounds.y * zoom;
        rf.setViewport({ x: x, y: y, zoom: zoom }, { duration: 200 });
    }, [rf, nodes]);
    useEffect(function () {
        if (!nodesReady)
            return;
        var t = window.setTimeout(fitNicely, 50);
        return function () { return window.clearTimeout(t); };
    }, [nodesReady, fitNicely]);
    useEffect(function () {
        var el = canvasRef.current;
        if (!el)
            return;
        var update = function () {
            var h = el.clientHeight;
            if (h > 0)
                setViewportHeight(function (prev) { return (Math.abs(prev - h) > 8 ? h : prev); });
        };
        update();
        if (typeof ResizeObserver === 'undefined')
            return;
        var ro = new ResizeObserver(update);
        ro.observe(el);
        return function () { return ro.disconnect(); };
    }, []);
    // Re-fit after the Show fields switch changes the layout.
    useEffect(function () {
        if (!nodesReady)
            return;
        var t = window.setTimeout(fitNicely, 80);
        return function () { return window.clearTimeout(t); };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [showFields]);
    useEffect(function () {
        var el = canvasRef.current;
        if (!el || typeof ResizeObserver === 'undefined')
            return;
        var t;
        var ro = new ResizeObserver(function () {
            window.clearTimeout(t);
            t = window.setTimeout(fitNicely, 120);
        });
        ro.observe(el);
        return function () {
            ro.disconnect();
            window.clearTimeout(t);
        };
    }, [fitNicely]);
    return (jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', gap: '8px', height: '100%', minHeight: 540 }, children: [jsxs(Box, { sx: { display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }, children: [jsx(Chip, { size: "small", color: "primary", label: "Page type" }), jsx(Chip, { size: "small", color: "info", label: "Component type" }), jsx(Chip, { size: "small", color: "secondary", variant: "outlined", label: "Fragment" }), jsx(Button, { size: "small", variant: "outlined", onClick: fitNicely, "data-testid": "diagram-fit", children: "Fit" }), jsx(FormControlLabel, { sx: { ml: '4px', mr: '4px' }, control: jsx(Switch, { size: "small", checked: showFields, onChange: function (e) { return changeShowFields(e.target.checked); }, inputProps: { 'aria-label': 'Show fields' }, "data-testid": "diagram-show-fields" }), label: jsx(Typography, { variant: "body2", children: "Show fields" }) }), jsxs(Typography, { variant: "caption", color: "text.secondary", children: [showFields ? 'Solid arrows start from item-selector fields.' : 'Solid arrows link types.', " Dashed arrows show fragment usage. Click a header to edit the type, or a field row to edit that field."] })] }), layoutWarning && jsx(Alert, { severity: "warning", children: layoutWarning }), jsx(Box, { ref: canvasRef, className: "contentmodel-flow-canvas", sx: { flexGrow: 1, minHeight: 500, border: 1, borderColor: 'divider', borderRadius: 1 }, children: nodes.length === 0 ? (jsx(Typography, { variant: "body2", color: "text.secondary", sx: { p: '16px' }, children: "No types yet." })) : (jsxs(index, { nodes: nodes, edges: edges, onNodesChange: onNodesChange, onEdgesChange: onEdgesChange, nodeTypes: NODE_TYPES, minZoom: 0.2, maxZoom: 1.75, panOnScroll: true, zoomOnScroll: false, panOnDrag: true, zoomOnPinch: true, zoomActivationKeyCode: ['Control', 'Meta'], preventScrolling: true, nodesConnectable: false, edgeTypes: EDGE_TYPES, elevateEdgesOnSelect: false, defaultEdgeOptions: { zIndex: 0 }, proOptions: { hideAttribution: true }, children: [jsx(Background, { gap: 24, size: 1.5, color: theme.palette.divider, bgColor: theme.palette.background.default }), jsx(Controls, { showInteractive: false })] })) }), editingField && (jsx(FieldEditorDialog, { siteId: props.siteId, model: props.model, field: editingField, isNew: false, canEdit: props.canEdit, onClose: function () { return setEditingFieldId(null); }, onSaved: function (f, r) {
                    var _a;
                    setEditingFieldId(null);
                    var regen = ((_a = r.regenerated) !== null && _a !== void 0 ? _a : []).filter(function (x) { return x.written; }).map(function (x) { return x.typeId; });
                    props.notify('Saved field ' + f.id + (regen.length ? '. Regenerated ' + regen.join(', ') : ''), 'success');
                    props.reload();
                } }))] }));
}
function DiagramView(props) {
    return (jsx(ErrorBoundary, { name: "Diagram", children: jsx(ReactFlowProvider, { children: jsx(DiagramCanvas, __assign({}, props)) }) }));
}

function ImportView(props) {
    var _a, _b, _c, _d, _e, _f, _g;
    var siteId = props.siteId, model = props.model, canEdit = props.canEdit;
    var _h = React.useState(0), step = _h[0], setStep = _h[1];
    var _j = React.useState([]), sourceSites = _j[0], setSourceSites = _j[1];
    var _k = React.useState(''), sourceSite = _k[0], setSourceSite = _k[1];
    var _l = React.useState([]), sourceTypes = _l[0], setSourceTypes = _l[1];
    var _m = React.useState(false), loadingTypes = _m[0], setLoadingTypes = _m[1];
    var _o = React.useState([]), selectedTypes = _o[0], setSelectedTypes = _o[1];
    var _p = React.useState(null), plan = _p[0], setPlan = _p[1];
    var _q = React.useState({}), resolutions = _q[0], setResolutions = _q[1];
    var _r = React.useState({}), typeOverrides = _r[0], setTypeOverrides = _r[1];
    var _s = React.useState(null), result = _s[0], setResult = _s[1];
    var _t = React.useState(false), busy = _t[0], setBusy = _t[1];
    var _u = React.useState(null), error = _u[0], setError = _u[1];
    React.useEffect(function () {
        apiGet(siteId, { action: 'source-sites' }).subscribe({
            next: function (r) {
                var _a;
                var list = (_a = r.sites) !== null && _a !== void 0 ? _a : [];
                setSourceSites(list);
                if (!sourceSite && list.length > 0) {
                    var self_1 = list.find(function (s) { return s.isSelf; });
                    setSourceSite(self_1 ? self_1.siteId : list[0].siteId);
                }
            },
            error: function (e) { return setError(errorMessage(e)); }
        });
    }, [siteId]);
    React.useEffect(function () {
        if (!sourceSite) {
            setSourceTypes([]);
            return;
        }
        setLoadingTypes(true);
        setSelectedTypes([]);
        setError(null);
        apiGet(siteId, { action: 'source-types', sourceSite: sourceSite }).subscribe({
            next: function (r) {
                var _a;
                setSourceTypes((_a = r.types) !== null && _a !== void 0 ? _a : []);
                setLoadingTypes(false);
            },
            error: function (e) {
                setLoadingTypes(false);
                setError(errorMessage(e));
            }
        });
    }, [siteId, sourceSite]);
    var existingFieldIds = React.useMemo(function () { var _a; return new Set(((_a = model.fields) !== null && _a !== void 0 ? _a : []).map(function (f) { return f.id; })); }, [model.fields]);
    var runPreview = function (typesToPreview) {
        if (!sourceSite || typesToPreview.length === 0)
            return;
        setBusy(true);
        setError(null);
        apiPost(siteId, { action: 'import-plan', sourceSite: sourceSite, typeIds: typesToPreview }).subscribe({
            next: function (r) {
                setBusy(false);
                if (!r.success) {
                    setError(r.error || 'Preview failed');
                    return;
                }
                setPlan(r);
                var initRes = {};
                for (var _i = 0, _a = r.fields; _i < _a.length; _i++) {
                    var f = _a[_i];
                    if (f.status === 'conflict' || f.status === 'merged') {
                        initRes[f.id] = { action: f.status === 'merged' ? 'merge' : 'skip', newId: f.id + '_imported', newLabel: (f.proposed.label || f.id) + ' (Imported)' };
                    }
                }
                setResolutions(initRes);
                var initTypes = {};
                for (var _b = 0, _c = r.types; _b < _c.length; _b++) {
                    var t = _c[_b];
                    if (t.status === 'exists' || t.unmanagedLocalForm) {
                        initTypes[t.id] = { action: 'skip', targetTypeId: t.suggestedRenameId };
                    }
                    else {
                        initTypes[t.id] = { action: 'create', targetTypeId: t.id };
                    }
                }
                setTypeOverrides(initTypes);
                setStep(1);
            },
            error: function (e) {
                setBusy(false);
                setError(errorMessage(e));
            }
        });
    };
    var toggleType = function (id) {
        return setSelectedTypes(function (prev) { return (prev.includes(id) ? prev.filter(function (x) { return x !== id; }) : __spreadArray(__spreadArray([], prev, true), [id], false)); });
    };
    var includeDependency = function (depTypeId) {
        var next = selectedTypes.includes(depTypeId) ? selectedTypes : __spreadArray(__spreadArray([], selectedTypes, true), [depTypeId], false);
        setSelectedTypes(next);
        runPreview(next);
    };
    var validateRenameId = function (origId, candidate) {
        var v = candidate.trim();
        if (!v)
            return 'Field ID is required';
        if (!/^[A-Za-z][A-Za-z0-9_-]*$/.test(v))
            return 'Must start with a letter and use only letters, digits, _ or -';
        if (existingFieldIds.has(v))
            return 'Already exists in the library';
        if (plan) {
            for (var _i = 0, _a = plan.fields; _i < _a.length; _i++) {
                var f = _a[_i];
                if (f.id !== origId && f.status === 'new' && f.id === v)
                    return 'Collides with another new field in this import';
            }
            for (var _b = 0, _c = Object.entries(resolutions); _b < _c.length; _b++) {
                var _d = _c[_b], k = _d[0], r = _d[1];
                if (k !== origId && r.action === 'rename' && r.newId.trim() === v)
                    return 'Duplicate renamed Field ID';
            }
        }
        return null;
    };
    var hasInvalidRename = React.useMemo(function () {
        if (!plan)
            return false;
        for (var _i = 0, _a = plan.fields; _i < _a.length; _i++) {
            var f = _a[_i];
            if (f.status === 'conflict') {
                var r = resolutions[f.id];
                if ((r === null || r === void 0 ? void 0 : r.action) === 'rename' && validateRenameId(f.id, r.newId))
                    return true;
            }
        }
        return false;
    }, [plan, resolutions, existingFieldIds]);
    var applyImport = function () {
        var _a;
        if (!plan)
            return;
        setBusy(true);
        setError(null);
        var payloadRes = {};
        for (var _i = 0, _b = plan.fields; _i < _b.length; _i++) {
            var f = _b[_i];
            if (f.status === 'new')
                payloadRes[f.id] = { action: 'create' };
            else if (f.status === 'match')
                payloadRes[f.id] = { action: 'reuse' };
            else if (f.status === 'update')
                payloadRes[f.id] = { action: 'update' };
            else {
                var r = (_a = resolutions[f.id]) !== null && _a !== void 0 ? _a : { action: 'skip', newId: '', newLabel: '' };
                payloadRes[f.id] =
                    r.action === 'rename'
                        ? { action: 'rename', newId: r.newId.trim(), newLabel: r.newLabel.trim() }
                        : r.action === 'merge' || f.status === 'merged'
                            ? { action: f.existing ? 'update' : 'create' }
                            : { action: 'skip' };
            }
        }
        apiPost(siteId, {
            action: 'import-apply',
            sourceSite: plan.sourceSite,
            typeIds: selectedTypes,
            resolutions: payloadRes,
            typeOverrides: typeOverrides
        }).subscribe({
            next: function (r) {
                setBusy(false);
                if (!r.success) {
                    setError(r.error || 'Import failed');
                    return;
                }
                setResult(r);
                setStep(2);
                props.reload();
                props.notify("Imported ".concat(r.typesSaved.length, " type(s) and ").concat(r.fieldsCreated.length + r.fieldsRenamed.length, " field(s)"), 'success');
            },
            error: function (e) {
                setBusy(false);
                setError(errorMessage(e));
            }
        });
    };
    var statusChip = function (f) {
        if (f.status === 'new')
            return jsx(Chip, { size: "small", color: "success", label: "New" });
        if (f.status === 'match')
            return jsx(Chip, { size: "small", color: "info", label: "Match" });
        if (f.status === 'update')
            return jsx(Chip, { size: "small", color: "warning", label: "Updated (raise limits)" });
        if (f.status === 'merged')
            return jsx(Chip, { size: "small", color: "secondary", label: "Merged" });
        return jsx(Chip, { size: "small", color: "error", label: "Conflict" });
    };
    return (jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', gap: '16px' }, "data-testid": "import-view", children: [jsxs(Stepper, { activeStep: step, children: [jsx(Step, { children: jsx(StepLabel, { children: "Pick source project & types" }) }), jsx(Step, { children: jsx(StepLabel, { children: "Preview & resolve collisions" }) }), jsx(Step, { children: jsx(StepLabel, { children: "Results" }) })] }), error && jsx(Alert, { severity: "error", children: error }), !canEdit && jsx(Alert, { severity: "info", children: "You have read-only access to this library. You can preview imports, but saving requires write access." }), step === 0 && (jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', gap: '16px' }, children: [jsxs(Paper, { variant: "outlined", sx: { p: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }, children: [jsx(Typography, { variant: "subtitle1", fontWeight: 600, children: "1. Source project (read-only)" }), jsxs(Typography, { variant: "body2", color: "text.secondary", children: ["Select any accessible project in this Studio. Content types are read from ", jsx("code", { children: "/config/studio/content-types/" }), " without modifying the source project."] }), jsxs(FormControl, { size: "small", sx: { maxWidth: 420 }, children: [jsx(InputLabel, { id: "import-source-site-label", children: "Source project" }), jsx(Select, { labelId: "import-source-site-label", label: "Source project", value: sourceSite, onChange: function (e) { return setSourceSite(String(e.target.value)); }, children: sourceSites.map(function (s) { return (jsxs(MenuItem, { value: s.siteId, children: [s.name, " (", s.siteId, ")", s.isSelf ? ' · current project' : ''] }, s.siteId)); }) })] })] }), jsxs(Paper, { variant: "outlined", sx: { p: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }, children: [jsxs(Typography, { variant: "subtitle1", fontWeight: 600, children: ["2. Content types in ", sourceSite || '—', " (", sourceTypes.length, ")"] }), loadingTypes && jsx(CircularProgress, { size: 22 }), !loadingTypes && sourceTypes.length === 0 && (jsx(Typography, { variant: "body2", color: "text.secondary", children: "No content types found in this project." })), !loadingTypes && sourceTypes.length > 0 && (jsxs(Box, { sx: { display: "flex", gap: "8px" }, children: [jsx(Button, { size: "small", variant: "outlined", onClick: function () { return setSelectedTypes(sourceTypes.map(function (t) { return t.id; })); }, children: "Select all" }), jsx(Button, { size: "small", onClick: function () { return setSelectedTypes([]); }, children: "Select none" })] })), !loadingTypes &&
                                sourceTypes.map(function (t) { return (jsx(Box, { sx: { display: 'flex', alignItems: 'center', gap: '8px' }, children: jsx(FormControlLabel, { control: jsx(Checkbox, { checked: selectedTypes.includes(t.id), onChange: function () { return toggleType(t.id); } }), label: jsxs(Box, { sx: { display: 'flex', alignItems: 'center', gap: '8px' }, children: [jsx(Typography, { variant: "body2", fontWeight: 500, children: t.label }), jsx(Typography, { variant: "caption", color: "text.secondary", children: t.id }), jsx(Chip, { size: "small", variant: "outlined", label: t.objectType })] }) }) }, t.id)); })] }), jsx(Box, { children: jsx(Button, { variant: "contained", disabled: busy || selectedTypes.length === 0, onClick: function () { return runPreview(selectedTypes); }, children: busy ? 'Analyzing…' : "Preview import (".concat(selectedTypes.length, ")") }) })] })), step === 1 && plan && (jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', gap: '16px' }, "data-testid": "import-preview", children: [jsxs(Box, { sx: { display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }, children: [jsxs(Typography, { variant: "subtitle1", fontWeight: 600, children: ["Import preview from ", plan.sourceSite] }), jsx(Chip, { size: "small", color: "success", label: "".concat(plan.summary.newFields, " New") }), jsx(Chip, { size: "small", color: "info", label: "".concat(plan.summary.matchingFields, " Match") }), ((_a = plan.summary.updatedFields) !== null && _a !== void 0 ? _a : 0) > 0 && jsx(Chip, { size: "small", color: "warning", label: "".concat(plan.summary.updatedFields, " Updated") }), jsx(Chip, { size: "small", color: plan.summary.conflicts > 0 ? 'error' : 'default', label: "".concat(plan.summary.conflicts, " Conflict") }), ((_b = plan.summary.mergedFields) !== null && _b !== void 0 ? _b : 0) > 0 && jsx(Chip, { size: "small", color: "secondary", label: "".concat(plan.summary.mergedFields, " Merged") }), ((_c = plan.summary.controlOverrides) !== null && _c !== void 0 ? _c : 0) > 0 && jsx(Chip, { size: "small", color: "secondary", variant: "outlined", label: "".concat(plan.summary.controlOverrides, " Control override(s)") })] }), plan.dependencies.length > 0 && (jsxs(Paper, { variant: "outlined", sx: { p: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }, children: [jsx(Typography, { variant: "subtitle2", children: "Referenced type dependencies" }), jsx(Typography, { variant: "body2", color: "text.secondary", children: "Node-selector fields in the selected types reference these content types, which are not yet in your library:" }), plan.dependencies.map(function (d) { return (jsxs(Box, { sx: { display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }, children: [jsx(Chip, { size: "small", variant: "outlined", label: d.typeId }), d.availableInSource ? (jsx(Button, { size: "small", variant: "outlined", disabled: busy, onClick: function () { return includeDependency(d.typeId); }, children: "Import dependency in this run" })) : (jsxs(Typography, { variant: "caption", color: "text.secondary", children: ["Not present in ", plan.sourceSite] }))] }, d.typeId)); })] })), ((_d = plan.notes) !== null && _d !== void 0 ? _d : []).length > 0 && (jsx(Alert, { severity: "info", "data-testid": "import-notes", children: ((_e = plan.notes) !== null && _e !== void 0 ? _e : []).map(function (n, i) { return (jsx("div", { children: n }, i)); }) })), jsxs(Paper, { variant: "outlined", sx: { p: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }, children: [jsxs(Typography, { variant: "subtitle2", children: ["Fields (", plan.fields.length, ")"] }), jsx(Typography, { variant: "caption", color: "text.secondary", children: "Compatible control-only differences (e.g. file-name vs auto-filename, input vs textarea) are a Match with a per-type control override. Differences in size and maxlength are treated as a Match (using the largest value seen; if larger than an existing library field, the library field is marked Updated and regenerates affected types). When definitions of the same field differ (between source types, or from the library), they are Merged into one best-fit library field: the largest limits, the smallest minimums, the control most types use (or the more capable control when controls are incompatible), the union of allowed types and repeat members, and optional unless every type requires it. Each type that differs keeps its own settings as per-type overrides, so its generated form stays equivalent to the source. Field ids that differ only in case share one library field. You can still choose \"Import as new field\" for a merged field." }), jsxs(Table, { size: "small", children: [jsx(TableHead, { children: jsxs(TableRow, { children: [jsx(TableCell, { children: "Field" }), jsx(TableCell, { children: "Control" }), jsx(TableCell, { children: "Status" }), jsx(TableCell, { children: "Action" })] }) }), jsx(TableBody, { children: plan.fields.map(function (f) {
                                            var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o;
                                            var res = (_a = resolutions[f.id]) !== null && _a !== void 0 ? _a : { action: 'skip', newId: f.id + '_imported', newLabel: f.proposed.label };
                                            var renameErr = f.status === 'conflict' && res.action === 'rename' ? validateRenameId(f.id, res.newId) : null;
                                            return (jsxs(React.Fragment, { children: [jsxs(TableRow, { children: [jsxs(TableCell, { children: [jsx(Typography, { variant: "body2", fontWeight: 500, children: f.proposed.label || f.id }), jsx(Typography, { variant: "caption", color: "text.secondary", children: f.id })] }), jsxs(TableCell, { children: [getControlSpec(f.proposed.control).label, ((_b = f.overrides) !== null && _b !== void 0 ? _b : []).length > 0 && jsx(Chip, { size: "small", color: "secondary", variant: "outlined", sx: { ml: "6px" }, label: "+".concat(((_c = f.overrides) !== null && _c !== void 0 ? _c : []).length, " override(s)") })] }), jsx(TableCell, { children: statusChip(f) }), jsxs(TableCell, { children: [f.status === 'new' && (jsx(Typography, { variant: "body2", color: "success.main", children: "Will create in library" })), f.status === 'match' && (jsx(Typography, { variant: "body2", color: "info.main", children: "Reuse existing field" })), f.status === 'update' && (jsxs(Typography, { variant: "body2", color: "warning.main", children: ["Raise ", ((_d = f.limitChanges) !== null && _d !== void 0 ? _d : []).map(function (c) { return "".concat(c.attr, ": ").concat(c.from, " \u2192 ").concat(c.to); }).join(", "), " (regenerates existing types)"] })), f.status === 'merged' && (jsxs(RadioGroup, { row: true, value: res.action === 'rename' ? 'rename' : 'merge', onChange: function (e) {
                                                                            return setResolutions(function (prev) {
                                                                                var _a;
                                                                                return (__assign(__assign({}, prev), (_a = {}, _a[f.id] = __assign(__assign({}, res), { action: e.target.value }), _a)));
                                                                            });
                                                                        }, children: [jsx(FormControlLabel, { value: "merge", control: jsx(Radio, { size: "small" }), label: "Use merged field" }), jsx(FormControlLabel, { value: "rename", control: jsx(Radio, { size: "small" }), label: "Import as new field" })] })), f.status === 'conflict' && (jsxs(RadioGroup, { row: true, value: res.action, onChange: function (e) {
                                                                            return setResolutions(function (prev) {
                                                                                var _a;
                                                                                return (__assign(__assign({}, prev), (_a = {}, _a[f.id] = __assign(__assign({}, res), { action: e.target.value }), _a)));
                                                                            });
                                                                        }, children: [jsx(FormControlLabel, { value: "skip", control: jsx(Radio, { size: "small" }), label: "Do not import (skip)" }), jsx(FormControlLabel, { value: "rename", control: jsx(Radio, { size: "small" }), label: "Import as new field" })] }))] })] }), f.status === 'merged' && (jsx(TableRow, { children: jsx(TableCell, { colSpan: 4, sx: { bgcolor: 'action.hover', py: '10px' }, children: jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', gap: '8px' }, children: [jsxs(Alert, { severity: "info", sx: { py: 0 }, children: ["Field ", jsx("b", { children: f.id }), " is merged from ", ((_e = f.usedByTypes) !== null && _e !== void 0 ? _e : []).length, " type(s)", ((_f = f.sourceIds) !== null && _f !== void 0 ? _f : []).length > 1 ? " (source ids ".concat(((_g = f.sourceIds) !== null && _g !== void 0 ? _g : []).join(', '), ")") : '', ". Chosen: ", ((_h = f.chosen) !== null && _h !== void 0 ? _h : []).join('; '), "."] }), ((_j = f.overrides) !== null && _j !== void 0 ? _j : []).length > 0 && (jsx(Box, { sx: { display: 'flex', flexDirection: 'column', gap: '2px' }, children: ((_k = f.overrides) !== null && _k !== void 0 ? _k : []).map(function (o, i) { return (jsxs(Typography, { variant: "caption", children: [jsx("b", { children: o.typeId }), ": keeps ", o.summary] }, i)); }) })), res.action === 'rename' && (jsxs(Box, { sx: { display: 'flex', gap: '12px', flexWrap: 'wrap' }, children: [jsx(TextField, { size: "small", label: "New field ID / variable name", value: res.newId, onChange: function (e) { return setResolutions(function (prev) {
                                                                                    var _a;
                                                                                    return (__assign(__assign({}, prev), (_a = {}, _a[f.id] = __assign(__assign({}, res), { newId: e.target.value }), _a)));
                                                                                }); } }), jsx(TextField, { size: "small", label: "New label", value: res.newLabel, onChange: function (e) { return setResolutions(function (prev) {
                                                                                    var _a;
                                                                                    return (__assign(__assign({}, prev), (_a = {}, _a[f.id] = __assign(__assign({}, res), { newLabel: e.target.value }), _a)));
                                                                                }); } })] }))] }) }) })), f.status === 'conflict' && (jsx(TableRow, { children: jsx(TableCell, { colSpan: 4, sx: { bgcolor: 'action.hover', py: '10px' }, children: jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', gap: '10px' }, children: [jsx(Alert, { severity: "error", sx: { py: 0 }, children: f.conflictScope === "between-types" ? jsxs(Fragment, { children: ["Field ", jsx("b", { children: f.id }), " has conflicting definitions across ", ((_l = f.usedByTypes) !== null && _l !== void 0 ? _l : []).length, " types (", ((_m = f.usedByTypes) !== null && _m !== void 0 ? _m : []).join(", "), "). It is skipped by default."] }) : jsxs(Fragment, { children: ["Field ", jsx("b", { children: f.id }), " already exists in the library with a different definition (used by ", ((_o = f.usedByTypes) !== null && _o !== void 0 ? _o : []).join(", "), "). It is skipped by default unless you choose \"Import as new field\"."] }) }), jsxs(Table, { size: "small", sx: { bgcolor: 'background.paper' }, children: [jsx(TableHead, { children: jsxs(TableRow, { children: [jsx(TableCell, { children: "Property" }), jsx(TableCell, { children: "Existing in library" }), jsxs(TableCell, { children: ["Incoming from ", plan.sourceSite] })] }) }), jsx(TableBody, { children: f.diffs.map(function (d) { return (jsxs(TableRow, { children: [jsx(TableCell, { children: jsx("code", { children: d.attr }) }), jsx(TableCell, { children: d.existing || '—' }), jsx(TableCell, { children: d.proposed || '—' })] }, d.attr)); }) })] }), res.action === 'rename' && (jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', gap: '8px' }, children: [jsxs(Box, { sx: { display: 'flex', gap: '12px', flexWrap: 'wrap' }, children: [jsx(TextField, { size: "small", label: "New field ID / variable name", value: res.newId, error: !!renameErr, helperText: renameErr || 'Must be unique in the library', onChange: function (e) {
                                                                                            return setResolutions(function (prev) {
                                                                                                var _a;
                                                                                                return (__assign(__assign({}, prev), (_a = {}, _a[f.id] = __assign(__assign({}, res), { newId: e.target.value }), _a)));
                                                                                            });
                                                                                        } }), jsx(TextField, { size: "small", label: "New label", value: res.newLabel, onChange: function (e) {
                                                                                            return setResolutions(function (prev) {
                                                                                                var _a;
                                                                                                return (__assign(__assign({}, prev), (_a = {}, _a[f.id] = __assign(__assign({}, res), { newLabel: e.target.value }), _a)));
                                                                                            });
                                                                                        } })] }), jsxs(Alert, { severity: "warning", sx: { py: 0 }, children: ["The generated form for the imported type will use the new variable name (", jsx("code", { children: res.newId.trim() || '…' }), "), so existing content in ", jsx("b", { children: plan.sourceSite }), " stores data under the old name (", jsx("code", { children: f.id }), ")."] })] }))] }) }) }))] }, f.id));
                                        }) })] })] }), jsxs(Paper, { variant: "outlined", sx: { p: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }, children: [jsxs(Typography, { variant: "subtitle2", children: ["Content types (", plan.types.length, ")"] }), plan.types.map(function (t) {
                                var _a;
                                var ov = (_a = typeOverrides[t.id]) !== null && _a !== void 0 ? _a : { action: 'create', targetTypeId: t.id };
                                var needsChoice = t.status === 'exists' || !!t.unmanagedLocalForm;
                                return (jsxs(Box, { sx: { p: '10px', border: 1, borderColor: 'divider', borderRadius: 1, display: 'flex', flexDirection: 'column', gap: '8px' }, children: [jsxs(Box, { sx: { display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }, children: [jsxs(Typography, { variant: "body2", fontWeight: 600, children: [t.type.label, " (", t.id, ")"] }), jsx(Chip, { size: "small", variant: "outlined", label: "".concat(t.type.sections.length, " section(s)") }), t.status === 'exists' && jsx(Chip, { size: "small", color: "warning", label: "Already in library" }), t.status === 'new' && t.unmanagedLocalForm && jsx(Chip, { size: "small", color: "warning", label: "Unmanaged form exists locally" }), !needsChoice && jsx(Chip, { size: "small", color: "success", label: "New type" })] }), needsChoice && (jsxs(Fragment, { children: [jsx(Alert, { severity: "warning", sx: { py: 0 }, children: t.status === 'exists'
                                                        ? "Type ".concat(t.id, " already exists in this library (").concat(t.existingLabel || t.id, "). It will not be overwritten unless you choose Overwrite.")
                                                        : "An unmanaged form-definition.xml already exists locally for ".concat(t.id, ". Choose Rename (e.g. ").concat(t.suggestedRenameId, ") to keep it untouched, or Overwrite explicitly.") }), jsxs(RadioGroup, { row: true, value: ov.action, onChange: function (e) {
                                                        return setTypeOverrides(function (prev) {
                                                            var _a;
                                                            return (__assign(__assign({}, prev), (_a = {}, _a[t.id] = __assign(__assign({}, ov), { action: e.target.value }), _a)));
                                                        });
                                                    }, children: [jsx(FormControlLabel, { value: "skip", control: jsx(Radio, { size: "small" }), label: "Do not import (skip)" }), jsx(FormControlLabel, { value: "rename", control: jsx(Radio, { size: "small" }), label: "Import with new type ID" }), jsx(FormControlLabel, { value: "overwrite", control: jsx(Radio, { size: "small" }), label: "Overwrite existing" })] }), ov.action === 'rename' && (jsx(TextField, { size: "small", label: "Target type ID", value: ov.targetTypeId, sx: { maxWidth: 360 }, onChange: function (e) {
                                                        return setTypeOverrides(function (prev) {
                                                            var _a;
                                                            return (__assign(__assign({}, prev), (_a = {}, _a[t.id] = __assign(__assign({}, ov), { targetTypeId: e.target.value }), _a)));
                                                        });
                                                    } }))] }))] }, t.id));
                            })] }), jsxs(Box, { sx: { display: 'flex', gap: '8px' }, children: [jsx(Button, { onClick: function () { return setStep(0); }, children: "Back" }), canEdit && (jsx(Button, { variant: "contained", disabled: busy || hasInvalidRename, onClick: applyImport, children: busy ? 'Importing…' : 'Save imported fields & types' }))] })] })), step === 2 && result && (jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', gap: '12px' }, children: [jsxs(Alert, { severity: "success", children: ["Import complete: ", result.fieldsCreated.length, " field(s) created, ", result.fieldsReused.length, " reused, ", result.fieldsRenamed.length, " renamed, ", result.fieldsSkipped.length, " skipped, ", result.typesSaved.length, " type(s) saved."] }), result.fieldsRenamed.length > 0 && (jsxs(Paper, { variant: "outlined", sx: { p: '12px' }, children: [jsx(Typography, { variant: "subtitle2", children: "Renamed fields" }), result.fieldsRenamed.map(function (r) { return (jsxs(Typography, { variant: "body2", children: [jsx("code", { children: r.from }), " \u2192 ", jsx("code", { children: r.to }), " (", r.label, ")"] }, r.to)); })] })), result.typesSaved.length > 0 && (jsxs(Paper, { variant: "outlined", sx: { p: '12px' }, children: [jsx(Typography, { variant: "subtitle2", children: "Saved types" }), result.typesSaved.map(function (t) { return (jsxs(Typography, { variant: "body2", children: [t.id, t.originalId !== t.id ? " (from ".concat(t.originalId, ")") : ''] }, t.id)); })] })), jsx(IssueList, { issues: (_g = (_f = result.validation) === null || _f === void 0 ? void 0 : _f.issues) !== null && _g !== void 0 ? _g : [], title: "Post-import validation" }), jsx(Box, { children: jsx(Button, { variant: "outlined", onClick: function () {
                                setStep(0);
                                setPlan(null);
                                setResult(null);
                            }, children: "Import more types" }) })] }))] }));
}

function ContentModelApp(props) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _k;
    var active = useActiveSiteId();
    var siteId = (_a = props.siteId) !== null && _a !== void 0 ? _a : active;
    var _l = React.useState(null), model = _l[0], setModel = _l[1];
    var _m = React.useState(null), error = _m[0], setError = _m[1];
    var _o = React.useState('fields'), view = _o[0], setView = _o[1];
    var _p = React.useState(null), openTypeId = _p[0], setOpenTypeId = _p[1];
    var _q = React.useState(null); _q[0]; var setOpenFragmentId = _q[1];
    var _r = React.useState(false), showIssues = _r[0], setShowIssues = _r[1];
    var _s = React.useState(false), importOpen = _s[0], setImportOpen = _s[1];
    var _t = React.useState(false), publishOpen = _t[0], setPublishOpen = _t[1];
    var _u = React.useState(null), toast = _u[0], setToast = _u[1];
    var reload = React.useCallback(function () {
        if (!siteId)
            return;
        apiGet(siteId, { action: 'list' }).subscribe({
            next: function (m) {
                setModel(m);
                setError(null);
            },
            error: function (e) { return setError(errorMessage(e)); }
        });
    }, [siteId]);
    React.useEffect(function () {
        reload();
    }, [reload]);
    var notify = function (msg, severity) {
        if (severity === void 0) { severity = 'info'; }
        return setToast({ msg: msg, severity: severity });
    };
    var canEdit = !!(model === null || model === void 0 ? void 0 : model.canEdit);
    var errors = (_d = (_c = (_b = model === null || model === void 0 ? void 0 : model.validation) === null || _b === void 0 ? void 0 : _b.issues) === null || _c === void 0 ? void 0 : _c.filter(function (i) { return i.level === 'error'; })) !== null && _d !== void 0 ? _d : [];
    var warnings = (_g = (_f = (_e = model === null || model === void 0 ? void 0 : model.validation) === null || _e === void 0 ? void 0 : _e.issues) === null || _f === void 0 ? void 0 : _f.filter(function (i) { return i.level === 'warning'; })) !== null && _g !== void 0 ? _g : [];
    return (jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0 }, "data-testid": "content-model-app", children: [jsxs(Box, { sx: { display: 'flex', alignItems: 'center', gap: '12px', px: '20px', pt: '16px', pb: '6px', flexWrap: 'wrap' }, children: [jsx(Typography, { variant: "h5", component: "h1", children: "Content Model Manager" }), jsx(Chip, { size: "small", variant: "outlined", label: siteId !== null && siteId !== void 0 ? siteId : '' }), model && !canEdit && jsx(Chip, { size: "small", label: "Read only" }), jsx(Box, { sx: { flexGrow: 1 } }), model && (jsx(Chip, { size: "small", color: errors.length ? 'error' : warnings.length ? 'warning' : 'success', label: errors.length ? "".concat(errors.length, " error(s)") : warnings.length ? "".concat(warnings.length, " warning(s)") : 'Model valid', onClick: function () { return setShowIssues(!showIssues); } }))] }), jsxs(Box, { sx: {
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    gap: '8px',
                    px: '20px',
                    pb: '8px',
                    flexWrap: 'wrap'
                }, "data-testid": "content-model-actions", children: [jsx(Button, { size: "small", variant: "outlined", disabled: !model, startIcon: jsx(Icon, { children: jsx(DownloadRoundedIcon, { fontSize: "small" }) }), onClick: function () { return setImportOpen(true); }, children: "Import" }), jsx(Button, { size: "small", variant: "outlined", disabled: !model, startIcon: jsx(Icon, { children: jsx(PublishRoundedIcon, { fontSize: "small" }) }), onClick: function () { return setPublishOpen(true); }, children: "Publish" }), jsx(Button, { size: "small", startIcon: jsx(Icon, { children: jsx(RefreshRoundedIcon, { fontSize: "small" }) }), onClick: reload, children: "Refresh" })] }), jsxs(Tabs, { value: view, onChange: function (_, v) { return setView(v); }, sx: { px: '12px', borderBottom: 1, borderColor: 'divider' }, children: [jsx(Tab, { value: "fields", label: "Fields".concat(model ? " (".concat(((_h = model.fields) !== null && _h !== void 0 ? _h : []).length, ")") : '') }), FRAGMENTS_ENABLED, jsx(Tab, { value: "types", label: "Types".concat(model ? " (".concat(((_k = model.types) !== null && _k !== void 0 ? _k : []).length, ")") : '') }), jsx(Tab, { value: "diagram", label: "Diagram" })] }), jsxs(Box, { sx: { flexGrow: 1, overflow: 'auto', p: '20px', display: 'flex', flexDirection: 'column', gap: '12px', minHeight: 0 }, children: [error && jsx(Alert, { severity: "error", children: error }), showIssues && model && jsx(IssueList, { issues: model.validation.issues, title: "Validation" }), !model && !error && (jsx(Box, { sx: { display: 'flex', justifyContent: 'center', p: '40px' }, children: jsx(CircularProgress, {}) })), model && siteId && view === 'fields' && (jsx(ErrorBoundary, { name: "Fields", children: jsx(FieldsView, { siteId: siteId, model: model, canEdit: canEdit, reload: reload, notify: notify, onOpenType: function (id) {
                                setOpenTypeId(id);
                                setView('types');
                            } }) })), FRAGMENTS_ENABLED, model && siteId && view === 'types' && (jsx(TypesView, { siteId: siteId, model: model, canEdit: canEdit, reload: reload, notify: notify, openTypeId: openTypeId })), model && siteId && view === 'diagram' && (jsx(DiagramView, { siteId: siteId, model: model, canEdit: canEdit, reload: reload, notify: notify, onOpenType: function (id) {
                            setOpenTypeId(id);
                            setView('types');
                        }, onOpenFragment: function (id) {
                            setOpenFragmentId(id);
                            setView('fragments');
                        } }))] }), importOpen && model && siteId && (jsxs(Dialog, { open: true, onClose: function () { return setImportOpen(false); }, maxWidth: "xl", fullWidth: true, PaperProps: { sx: { height: '90vh' } }, children: [jsxs(DialogTitle, { sx: { display: 'flex', alignItems: 'center', gap: 1 }, children: [jsx(Box, { sx: { flexGrow: 1 }, children: "Import Content Types" }), jsx(IconButton, { "aria-label": "Close", onClick: function () { return setImportOpen(false); }, children: jsx(Icon, { children: jsx(CloseRoundedIcon, {}) }) })] }), jsx(DialogContent, { dividers: true, sx: { overflow: 'auto' }, children: jsx(ErrorBoundary, { name: "Import", children: jsx(ImportView, { siteId: siteId, model: model, canEdit: canEdit, reload: reload, notify: notify }) }) })] })), publishOpen && model && siteId && (jsxs(Dialog, { open: true, onClose: function () { return setPublishOpen(false); }, maxWidth: "xl", fullWidth: true, PaperProps: { sx: { height: '90vh' } }, children: [jsxs(DialogTitle, { sx: { display: 'flex', alignItems: 'center', gap: 1 }, children: [jsx(Box, { sx: { flexGrow: 1 }, children: "Publish Content Types" }), jsx(IconButton, { "aria-label": "Close", onClick: function () { return setPublishOpen(false); }, children: jsx(Icon, { children: jsx(CloseRoundedIcon, {}) }) })] }), jsx(DialogContent, { dividers: true, sx: { overflow: 'auto' }, children: jsx(ErrorBoundary, { name: "Publish", children: jsx(PublishView, { siteId: siteId, model: model, canEdit: canEdit, reload: reload, notify: notify }) }) })] })), jsx(Snackbar, { open: !!toast, autoHideDuration: 5000, onClose: function () { return setToast(null); }, anchorOrigin: { vertical: 'bottom', horizontal: 'left' }, children: toast ? (jsx(Alert, { severity: toast.severity, onClose: function () { return setToast(null); }, children: toast.msg })) : undefined })] }));
}

/** The Content Model Manager as a page in Project Tools. */
function ContentModelTool() {
    return jsx(ContentModelApp, {});
}

/** Sidebar entry that opens the Content Model Manager full screen. */
function OpenContentModelButton(props) {
    var _a = props.title, title = _a === void 0 ? 'Content Model' : _a, _b = props.icon, icon = _b === void 0 ? { id: '@mui/icons-material/AccountTreeRounded' } : _b;
    var _c = useState(false), open = _c[0], setOpen = _c[1];
    return (jsxs(Fragment, { children: [jsx(ToolsPanelListItemButton, { icon: icon, title: title, onClick: function () { return setOpen(true); } }), jsxs(Dialog, { open: open, onClose: function () { return setOpen(false); }, fullScreen: true, PaperProps: { sx: { display: 'flex', flexDirection: 'column' } }, children: [jsx(Box, { sx: { display: 'flex', justifyContent: 'flex-end', px: '12px', pt: '8px' }, children: jsx(Button, { size: "small", onClick: function () { return setOpen(false); }, children: "Close" }) }), jsx(Box, { sx: { flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }, children: open && jsx(ContentModelApp, {}) })] })] }));
}

function hostControls() {
    var _a, _b, _c;
    return (_c = (_b = (_a = window.craftercms) === null || _a === void 0 ? void 0 : _a.formsEngine) === null || _b === void 0 ? void 0 : _b.controls) !== null && _c !== void 0 ? _c : {};
}
function useFormValue(id) {
    return hostControls().useFieldValue(id);
}
function parseMap(raw) {
    if (raw === undefined || raw === null || raw === '')
        return { value: {}, valid: true };
    if (typeof raw === 'object' && !Array.isArray(raw))
        return { value: raw, valid: true };
    try {
        var parsed = JSON.parse(String(raw));
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed))
            return { value: parsed, valid: true };
    }
    catch (_a) {
        // Preserve invalid stored data until the user edits it.
    }
    return { value: {}, valid: false };
}
function text(v) {
    var _a;
    if (v === undefined || v === null)
        return '';
    if (typeof v === 'object' && '#text' in v)
        return String((_a = v['#text']) !== null && _a !== void 0 ? _a : '');
    return typeof v === 'object' ? JSON.stringify(v) : String(v);
}
function legacyProperties(legacy, base) {
    if (!legacy || typeof legacy !== 'object')
        return null;
    var raw = Array.isArray(legacy) ? legacy : legacy.item;
    if (raw === undefined || raw === null || raw === '')
        return null;
    var items = Array.isArray(raw) ? raw : [raw];
    var out = {};
    items.forEach(function (item) {
        var _a;
        var k = text(item === null || item === void 0 ? void 0 : item.key_s);
        if (!k)
            return;
        var v = text(item === null || item === void 0 ? void 0 : item.value_s);
        var original = base[k];
        // Keep the typed value already stored in properties_s when the legacy copy is equivalent.
        var same = Object.prototype.hasOwnProperty.call(base, k) &&
            (original !== null && typeof original === 'object' ? JSON.stringify(original) : String(original !== null && original !== void 0 ? original : '')) === v;
        out = __assign(__assign({}, out), (_a = {}, _a[k] = same ? original : v, _a));
    });
    return Object.keys(out).length ? out : null;
}
function FieldPropertiesControl(props) {
    var control = useFormValue('control_s')[0];
    var _a = useFormValue('controlProperties_o'), legacy = _a[0], setLegacy = _a[1];
    var constraints = props.field.id === 'constraints_s';
    var parsed = parseMap(props.value);
    var previous = constraints ? null : legacyProperties(legacy, parsed.value);
    var value = previous !== null && previous !== void 0 ? previous : parsed.value;
    return (jsx(PropertiesPanel, { control: text(control) || 'input', kind: constraints ? 'constraints' : 'properties', value: value, disabled: props.readonly, inputId: props.inputId, onChange: function (next) {
            props.setValue(JSON.stringify(next));
            if (!constraints && previous)
                setLegacy('');
        } }));
}
/** Keeps previously stored key/value lists available to the unified properties editor without showing a second editor. */
function LegacyPropertiesControl(_props) {
    return null;
}

var descriptor = {
    // Studio 5 supports form controls; the local Studio UI typings predate this property.
    locales: undefined,
    scripts: undefined,
    stylesheets: undefined,
    id: 'org.rd.plugin.contentmodel',
    controls: {
        'org.rd.plugin.contentmodel.properties': {
            apiVersion: 1,
            Component: FieldPropertiesControl
        },
        'org.rd.plugin.contentmodel.legacy-properties': {
            apiVersion: 1,
            Component: LegacyPropertiesControl,
            fieldChrome: false
        }
    },
    widgets: {
        'org.rd.plugin.contentmodel.ContentModelTool': ContentModelTool,
        'org.rd.plugin.contentmodel.OpenContentModelButton': OpenContentModelButton,
        'org.rd.plugin.contentmodel.ContentModelApp': ContentModelApp
    }
};
var plugin = descriptor;

export { ContentModelApp, ContentModelTool, OpenContentModelButton, plugin as default };
