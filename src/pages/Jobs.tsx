import { Container, Typography, List, ListItem, ListItemText } from "@mui/material";
import { useLocation } from "react-router-dom";

const MOCK_JOBS = [
  { id:"1", title:"Store Supervisor", loc:"Suva", unit:"retail" },
  { id:"2", title:"Accounts Officer", loc:"Lautoka", unit:"finance" },
  { id:"3", title:"Helpdesk Analyst", loc:"Suva", unit:"it" },
];

export default function Jobs(){
  const params = new URLSearchParams(useLocation().search);
  const q = (params.get("q") || "").toLowerCase();
  const loc = (params.get("loc") || "").toLowerCase();
  const unit = (params.get("unit") || "").toLowerCase();
  const track = (params.get("track") || "").toLowerCase();

  const filtered = MOCK_JOBS.filter(j => 
    (!q || j.title.toLowerCase().includes(q)) &&
    (!loc || j.loc.toLowerCase().includes(loc)) &&
    (!unit || j.unit === unit) &&
    (!track || true)
  );

  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h4" gutterBottom>Open Roles</Typography>
      <List>
        {filtered.map(j=>(
          <ListItem key={j.id} component="a" href={`/jobs/${j.id}`} disableGutters>
            <ListItemText primary={j.title} secondary={`${j.loc} • ${j.unit}`} />
          </ListItem>
        ))}
      </List>
      {filtered.length === 0 && <Typography>No jobs match your search yet.</Typography>}
    </Container>
  );
}
