import { useState } from "react";
import { Box, Typography, IconButton, Collapse } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

interface JsonTreeProps {
  data: unknown;
  label?: string;
  depth?: number;
  defaultExpanded?: boolean;
}

const INDENT = 16;

function JsonValue({ value }: { value: unknown }) {
  if (value === null) return <span style={{ color: "#ef9a9a" }}>null</span>;
  if (typeof value === "boolean")
    return <span style={{ color: "#ce93d8" }}>{String(value)}</span>;
  if (typeof value === "number")
    return <span style={{ color: "#80cbc4" }}>{value}</span>;
  if (typeof value === "string")
    return <span style={{ color: "#a5d6a7" }}>"{value}"</span>;
  return null;
}

export default function JsonTree({
  data,
  label,
  depth = 0,
  defaultExpanded = depth < 2,
}: JsonTreeProps) {
  const [open, setOpen] = useState(defaultExpanded);

  const isObject = typeof data === "object" && data !== null && !Array.isArray(data);
  const isArray = Array.isArray(data);
  const isExpandable = isObject || isArray;

  const entries = isObject
    ? Object.entries(data as Record<string, unknown>)
    : isArray
    ? (data as unknown[]).map((v, i) => [String(i), v] as [string, unknown])
    : [];

  const bracket = isArray ? ["[", "]"] : ["{", "}"];
  const count = entries.length;

  if (!isExpandable) {
    return (
      <Box component="span" sx={{ fontFamily: "monospace", fontSize: 13 }}>
        {label !== undefined && (
          <span style={{ color: "#90caf9" }}>
            "{label}":{" "}
          </span>
        )}
        <JsonValue value={data} />
      </Box>
    );
  }

  return (
    <Box sx={{ fontFamily: "monospace", fontSize: 13 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
          ml: `-${INDENT}px`,
          pl: `${INDENT}px`,
          "&:hover": { backgroundColor: "rgba(255,255,255,0.05)" },
          borderRadius: 1,
        }}
        onClick={() => setOpen((v) => !v)}
      >
        <IconButton size="small" sx={{ p: 0, mr: 0.5, color: "#bdbdbd" }}>
          {open ? (
            <ExpandMoreIcon sx={{ fontSize: 16 }} />
          ) : (
            <ChevronRightIcon sx={{ fontSize: 16 }} />
          )}
        </IconButton>

        {label !== undefined && (
          <span style={{ color: "#90caf9" }}>"{label}": </span>
        )}

        <span style={{ color: "#bdbdbd" }}>{bracket[0]}</span>

        {!open && (
          <Typography
            component="span"
            sx={{ fontSize: 11, color: "#757575", mx: 0.5 }}
          >
            {count} {count === 1 ? "item" : "items"}
          </Typography>
        )}

        {!open && <span style={{ color: "#bdbdbd" }}>{bracket[1]}</span>}
      </Box>

      <Collapse in={open} timeout="auto">
        <Box sx={{ pl: `${INDENT * 1.5}px` }}>
          {entries.map(([key, val]) => (
            <Box key={key} sx={{ my: 0.25 }}>
              {typeof val === "object" && val !== null ? (
                <JsonTree
                  data={val}
                  label={isObject ? key : undefined}
                  depth={depth + 1}
                  defaultExpanded={depth + 1 < 2}
                />
              ) : (
                <Box sx={{ fontFamily: "monospace", fontSize: 13 }}>
                  {isObject && (
                    <span style={{ color: "#90caf9" }}>"{key}": </span>
                  )}
                  <JsonValue value={val} />
                </Box>
              )}
            </Box>
          ))}
        </Box>
        <Box sx={{ color: "#bdbdbd", pl: 0.5 }}>{bracket[1]}</Box>
      </Collapse>
    </Box>
  );
}
