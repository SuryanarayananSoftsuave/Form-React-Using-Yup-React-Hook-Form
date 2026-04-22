import { useState } from "react";

function TreeNodes({ nodes, depth, selectedId, onSelect, expanded, toggle }) {
  return (
    <ul className="tree-list" role="tree" style={{ paddingLeft: depth ? 12 : 0 }}>
      {nodes.map((node) => {
        const hasChildren = node.children?.length > 0;
        const open = expanded[node.id];
        const selected = selectedId === node.id;
        return (
          <li key={node.id} className="tree-node" role="treeitem" aria-expanded={hasChildren ? open : undefined}>
            <div className="tree-row">
              {hasChildren ? (
                <button
                  type="button"
                  className="tree-toggle"
                  onClick={() => toggle(node.id)}
                  aria-label={open ? "Collapse" : "Expand"}
                >
                  {open ? "▼" : "▶"}
                </button>
              ) : (
                <span className="tree-toggle tree-toggle--spacer" />
              )}
              <button
                type="button"
                className={`tree-label ${selected ? "tree-label--selected" : ""}`}
                onClick={() => onSelect(node.id)}
              >
                {node.label}
              </button>
            </div>
            {hasChildren && open && (
              <TreeNodes
                nodes={node.children}
                depth={depth + 1}
                selectedId={selectedId}
                onSelect={onSelect}
                expanded={expanded}
                toggle={toggle}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function TreeSelectField({ tree, value, onChange }) {
  const [expanded, setExpanded] = useState(() =>
    tree.reduce((acc, n) => ({ ...acc, [n.id]: true }), {})
  );

  const toggle = (id) => setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="tree-select" role="tree">
      <TreeNodes nodes={tree} depth={0} selectedId={value} onSelect={onChange} expanded={expanded} toggle={toggle} />
    </div>
  );
}
