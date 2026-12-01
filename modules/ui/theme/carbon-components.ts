import {
  ActionIcon,
  Alert,
  AppShell,
  Autocomplete,
  Badge,
  Button,
  Card,
  Cascader,
  Checkbox,
  Combobox,
  ComboboxChevron,
  Drawer,
  Input,
  Menu,
  Modal,
  MultiSelect,
  NavLink,
  Overlay,
  Pagination,
  Paper,
  Pill,
  Popover,
  Radio,
  SegmentedControl,
  Select,
  Switch,
  Table,
  Tabs,
  TagsInput,
  Tooltip,
  TreeSelect,
} from "@mantine/core";

import classes from "./carbon-components.module.css";
import { carbonExtraComponents } from "./carbon-extra-components";
import { carbonLightColors } from "./carbon-palette";

const selectClassNames = {
  dropdown: classes["select-dropdown"],
  option: classes.option,
  empty: classes["select-empty"],
  groupLabel: classes["select-group-label"],
  input: classes["select-input"],
};

const selectDropdown = { radius: 0, shadow: "sm", offset: 0 };

function colorState(color: string | undefined, primary: string) {
  const name = color || primary;
  if (!Object.hasOwn(carbonLightColors, name)) return {};

  return {
    "--carbon-filled-active": `var(--mantine-color-${name}-filled-active)`,
    "--carbon-hover-color": `var(--mantine-color-${name}-filled-hover)`,
  };
}

export const carbonComponents = {
  ...carbonExtraComponents,
  Button: Button.extend({
    defaultProps: { size: "md" },
    classNames: { root: classes.button },
    vars: (theme, props) => ({
      root: {
        ...colorState(props.color, theme.primaryColor),
        ...(props.variant === "default" && !props.color
          ? {
              "--button-bg": "transparent",
              "--button-hover": "var(--carbon-button-secondary-hover)",
              "--button-color": "var(--carbon-button-secondary)",
              "--button-bd": "1px solid var(--carbon-button-secondary)",
            }
          : {}),
      },
    }),
  }),
  ActionIcon: ActionIcon.extend({
    defaultProps: { size: "md" },
    classNames: { root: classes["action-icon"] },
    vars: (theme, props) => ({
      root: {
        ...colorState(props.color, theme.primaryColor),
        ...(props.variant === "default" && !props.color
          ? {
              "--ai-bg": "transparent",
              "--ai-hover": "var(--carbon-hover)",
              "--ai-color": "var(--carbon-text-1)",
              "--ai-bd": "1px solid var(--carbon-button-secondary)",
            }
          : {}),
      },
    }),
  }),
  Input: Input.extend({
    defaultProps: { size: "md" },
    classNames: { wrapper: classes["input-wrapper"], input: classes.input },
  }),
  Checkbox: Checkbox.extend({
    defaultProps: { radius: 2 },
    classNames: {
      root: classes.checkbox,
      body: classes["choice-body"],
      inner: classes["choice-inner"],
      input: classes.choice,
    },
  }),
  Radio: Radio.extend({
    classNames: {
      root: classes.radio,
      body: classes["choice-body"],
      inner: classes["choice-inner"],
      radio: classes.choice,
    },
  }),
  Switch: Switch.extend({
    classNames: { root: classes.switch, track: classes.track },
  }),
  SegmentedControl: SegmentedControl.extend({
    classNames: {
      root: classes.segmented,
      indicator: classes["segmented-indicator"],
      label: classes["segmented-label"],
    },
  }),
  Combobox: Combobox.extend({
    defaultProps: selectDropdown,
    classNames: {
      dropdown: selectClassNames.dropdown,
      option: selectClassNames.option,
      empty: selectClassNames.empty,
      groupLabel: selectClassNames.groupLabel,
    },
  }),
  ComboboxChevron: ComboboxChevron.extend({
    classNames: { chevron: classes["select-chevron"] },
  }),
  Select: Select.extend({
    defaultProps: {
      size: "md",
      checkIconPosition: "right",
      maxDropdownHeight: 220,
    },
    classNames: selectClassNames,
  }),
  MultiSelect: MultiSelect.extend({
    defaultProps: {
      size: "md",
      checkIconPosition: "right",
      maxDropdownHeight: 220,
    },
    classNames: { ...selectClassNames, pill: classes["select-pill"] },
  }),
  Autocomplete: Autocomplete.extend({
    defaultProps: { size: "md", maxDropdownHeight: 220 },
    classNames: selectClassNames,
  }),
  TagsInput: TagsInput.extend({
    defaultProps: { size: "md", maxDropdownHeight: 220 },
    classNames: { ...selectClassNames, pill: classes["select-pill"] },
  }),
  Cascader: Cascader.extend({
    classNames: { ...selectClassNames, columnOption: classes.option },
  }),
  TreeSelect: TreeSelect.extend({
    classNames: { ...selectClassNames, pill: classes["select-pill"] },
  }),
  Pill: Pill.extend({
    defaultProps: { radius: "xs" },
  }),
  Menu: Menu.extend({
    defaultProps: { shadow: "sm" },
    classNames: { dropdown: classes.dropdown, item: classes["menu-item"] },
  }),
  Popover: Popover.extend({
    defaultProps: { shadow: "sm" },
    classNames: { dropdown: classes.dropdown },
  }),
  Tooltip: Tooltip.extend({ classNames: { tooltip: classes.tooltip } }),
  Overlay: Overlay.extend({ classNames: { root: classes.overlay } }),
  Modal: Modal.extend({
    defaultProps: { radius: 0, centered: true, size: 520 },
    classNames: { content: classes.surface, header: classes.surface },
  }),
  Drawer: Drawer.extend({
    defaultProps: { position: "right" },
    classNames: { content: classes.surface, header: classes.surface },
  }),
  Card: Card.extend({ classNames: { root: classes.surface } }),
  Paper: Paper.extend({ classNames: { root: classes.surface } }),
  AppShell: AppShell.extend({
    classNames: {
      header: classes["shell-section"],
      navbar: classes["shell-section"],
      aside: classes["shell-section"],
      footer: classes["shell-section"],
    },
  }),
  Table: Table.extend({
    defaultProps: {
      highlightOnHover: true,
      withTableBorder: true,
      horizontalSpacing: "md",
      verticalSpacing: 9,
    },
    classNames: { table: classes.table, thead: classes["table-head"] },
  }),
  Tabs: Tabs.extend({ classNames: { root: classes.tabs, tab: classes.tab } }),
  NavLink: NavLink.extend({ classNames: { root: classes["nav-link"] } }),
  Pagination: Pagination.extend({
    classNames: { control: classes["pagination-control"] },
    vars: (_theme, props) => ({
      root: props.color
        ? {}
        : {
            "--pagination-active-bg": "var(--carbon-highlight)",
            "--pagination-active-color": "var(--carbon-text-1)",
          },
    }),
  }),
  Alert: Alert.extend({ classNames: { title: classes["alert-title"] } }),
  Badge: Badge.extend({
    defaultProps: { radius: 0 },
    classNames: { root: classes.badge },
  }),
};
