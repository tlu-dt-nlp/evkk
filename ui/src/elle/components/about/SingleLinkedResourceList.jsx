import { List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import '../styles/SingleLinkedResourceList.css';

export default function SingleLinkedResourceList({list}) {

  return (
    <List className="single-linked-resource-list">
      {list.map(elem =>
        <ListItem key={elem.id}>
          <ListItemIcon>
            <FiberManualRecordIcon/>
          </ListItemIcon>
          {elem.href ? (
            <ListItemButton href={elem.href}
                            target="_blank"
                            rel="noopener noreferrer">
              <ListItemText disableTypography
                            primary={<span dangerouslySetInnerHTML={{__html: elem.content}}></span>}/>
            </ListItemButton>
          ) : (
            <ListItemText disableTypography
                          sx={{ py: 1, pr: 2 }}
                          primary={<span dangerouslySetInnerHTML={{__html: elem.content}}></span>}/>
          )}
        </ListItem>
      )}
    </List>
  );
}
