import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';
import { IconBadge } from './IconBadge';
import { Reveal } from './Reveal';

export interface CardItem {
  id: string;
  title: string;
  body: string;
  art?: ReactNode;
  icon?: ReactNode;
}

export function CardGrid({
  heading,
  items,
  columns,
}: {
  heading: string;
  items: CardItem[];
  columns: number;
}) {
  return (
    <Stack component="section" spacing={3}>
      <Typography variant="h4" component="h2" sx={{ fontWeight: 700 }}>
        {heading}
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: `repeat(${columns}, 1fr)` },
        }}
      >
        {items.map((item) => (
          <Reveal key={item.id}>
            <Card
              variant="outlined"
              sx={{
                height: '100%',
                transition: 'transform .2s, border-color .2s',
                '&:hover': { transform: 'translateY(-4px)', borderColor: 'primary.main' },
              }}
            >
              {item.art}
              <CardContent>
                {item.icon && (
                  <Box sx={{ mb: 2 }}>
                    <IconBadge size={56}>{item.icon}</IconBadge>
                  </Box>
                )}
                <Typography variant="h6" component="h3" gutterBottom>
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.body}
                </Typography>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </Box>
    </Stack>
  );
}
