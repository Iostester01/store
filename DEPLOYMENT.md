# Deployment Guide

This guide covers deploying DepartmentalStore to production environments.

## Pre-Deployment Checklist

- [ ] Backend `.env` has production values
- [ ] Frontend API URL points to production backend
- [ ] All environment variables are set
- [ ] Database backups are created
- [ ] SSL/TLS certificates are configured
- [ ] CORS origins are restricted
- [ ] Sensitive secrets are secured (not in git)
- [ ] Tests pass locally
- [ ] Code review completed

---

## Backend Deployment

### Environment Setup

Create production `.env` file:

```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/departmentalstore?retryWrites=true&w=majority
JWT_SECRET=use_a_very_strong_random_secret_key_here
CORS_ORIGIN=https://yourdomain.com
```

### Option 1: Heroku Deployment

**Prerequisites:**
- Heroku CLI installed
- Heroku account

**Steps:**

1. Create Heroku app:
```bash
heroku create departmentalstore-backend
```

2. Set environment variables:
```bash
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=mongodb+srv://...
heroku config:set JWT_SECRET=your_secret_key
heroku config:set CORS_ORIGIN=https://yourdomain.com
```

3. Deploy:
```bash
git push heroku main
```

4. View logs:
```bash
heroku logs --tail
```

### Option 2: Railway Deployment

**Prerequisites:**
- Railway account
- Connected GitHub repository

**Steps:**

1. Go to [railway.app](https://railway.app)
2. Create new project from GitHub
3. Add MongoDB service
4. Set environment variables in project settings
5. Deploy automatically on push to main branch

### Option 3: Render Deployment

**Prerequisites:**
- Render account
- Connected GitHub repository

**Steps:**

1. Go to [render.com](https://render.com)
2. Create new Web Service
3. Connect GitHub repository
4. Configure environment:
   - Runtime: Node
   - Build command: `npm install`
   - Start command: `npm start`
5. Add MongoDB connection string
6. Deploy

### Option 4: Traditional VPS (AWS EC2, DigitalOcean, Linode)

**On your server:**

1. Install Node.js and MongoDB:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs mongodb-org
```

2. Clone repository:
```bash
cd /var/www
git clone https://github.com/yourusername/departmentalstore.git
cd departmentalstore/backend
npm install
```

3. Configure systemd service:
```bash
sudo nano /etc/systemd/system/departmentalstore.service
```

```ini
[Unit]
Description=DepartmentalStore Backend
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/var/www/departmentalstore/backend
ExecStart=/usr/bin/node server.js
Environment="NODE_ENV=production"
Environment="PORT=5000"
Environment="MONGODB_URI=..."
Environment="JWT_SECRET=..."
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

4. Start service:
```bash
sudo systemctl start departmentalstore
sudo systemctl enable departmentalstore
sudo systemctl status departmentalstore
```

5. Setup Nginx reverse proxy:
```nginx
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

6. Enable SSL with Let's Encrypt:
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d api.yourdomain.com
```

---

## Frontend Deployment

### Build for Production

```bash
cd frontend
npm install
npm run build
```

Creates optimized files in `dist/` folder (~50-100KB gzipped).

### Option 1: Vercel (Recommended for React)

**Prerequisites:**
- Vercel account
- GitHub connected

**Steps:**

1. Import project in Vercel dashboard
2. Set environment variables:
   ```
   VITE_API_URL=https://api.yourdomain.com
   ```
3. Deploy automatically on push

### Option 2: Netlify

**Prerequisites:**
- Netlify account
- GitHub connected

**Steps:**

1. Create new site from Git
2. Build settings:
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `frontend/dist`
3. Set environment variable:
   ```
   VITE_API_URL=https://api.yourdomain.com
   ```
4. Deploy

### Option 3: GitHub Pages

**Steps:**

1. Update `vite.config.js`:
```javascript
export default {
  base: '/departmentalstore/', // Your repo name
  // ... rest of config
}
```

2. Deploy:
```bash
cd frontend
npm run build
# Add to git and push
git add dist/
git commit -m "Deploy to GitHub Pages"
git push
```

3. In GitHub Settings → Pages, select `dist` folder as source

### Option 4: Traditional Hosting (Apache/Nginx)

1. Upload `dist/` folder to server
2. Configure web server:

**Nginx:**
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    
    root /var/www/departmentalstore/frontend/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    location /api {
        proxy_pass http://api.yourdomain.com;
    }
}
```

**Apache:**
```apache
<Directory /var/www/departmentalstore/frontend/dist>
    RewriteEngine On
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule ^ index.html [QSA,L]
</Directory>
```

---

## Database Deployment

### MongoDB Atlas (Recommended)

1. Create cluster at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create database user and get connection string
3. Add IP whitelist (or 0.0.0.0 for any)
4. Use connection string in `MONGODB_URI`

### Self-Hosted MongoDB

```bash
# On production server
sudo apt-get install mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod

# Create database and user
mongo
> use departmentalstore
> db.createUser({
    user: "storeuser",
    pwd: "strong_password",
    roles: ["readWrite"]
  })
```

### Backup Strategy

**Daily backups:**
```bash
# Cron job
0 2 * * * /usr/bin/mongodump --db departmentalstore --out /backups/mongo_$(date +\%Y\%m\%d)
```

**Retention policy:**
- Keep daily backups for 7 days
- Keep weekly backups for 4 weeks
- Keep monthly backups for 1 year

---

## SSL/TLS & Security

### Enable HTTPS

For traditional hosting:
```bash
# Install certbot
sudo apt-get install certbot python3-certbot-nginx

# Generate certificate
sudo certbot certonly --nginx -d yourdomain.com -d api.yourdomain.com

# Auto-renew
sudo certbot renew --dry-run
```

### Security Headers

Add to Nginx:
```nginx
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
```

### CORS Configuration

In backend `server.js`:
```javascript
app.use(cors({
  origin: [
    'https://yourdomain.com',
    'https://www.yourdomain.com'
  ],
  credentials: true,
  optionsSuccessStatus: 200
}));
```

---

## Performance Optimization

### Backend

1. **Enable compression:**
```bash
npm install compression
```

```javascript
const compression = require('compression');
app.use(compression());
```

2. **Add caching headers:**
```javascript
app.use((req, res, next) => {
  if (req.path.startsWith('/api')) {
    res.set('Cache-Control', 'no-cache');
  } else {
    res.set('Cache-Control', 'public, max-age=3600');
  }
  next();
});
```

3. **Database indexes** - Already configured in DATABASE.md

### Frontend

1. **Image optimization:**
   - Use WebP format
   - Compress images
   - Use CDN for static assets

2. **Code splitting:**
   - Vite does this automatically
   - Lazy load routes if needed

3. **Bundle analysis:**
```bash
npm install -D vite-plugin-visualizer
# Then use in vite.config.js
```

---

## Monitoring & Logging

### Backend Logging

Add Winston:
```bash
npm install winston
```

```javascript
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

logger.info('Application started');
```

### Error Tracking

Integrate Sentry:
```bash
npm install @sentry/node
```

```javascript
const Sentry = require("@sentry/node");

Sentry.init({ dsn: process.env.SENTRY_DSN });
app.use(Sentry.Handlers.errorHandler());
```

### Uptime Monitoring

Use UptimeRobot or Pingdom:
- Monitor `https://api.yourdomain.com/`
- Set alerts for downtime
- Get notifications via email/SMS

### Analytics

Track frontend usage:
- Google Analytics
- Mixpanel
- Segment

---

## Continuous Integration/Deployment (CI/CD)

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy Backend
        run: |
          git push heroku main
        env:
          HEROKU_API_KEY: ${{ secrets.HEROKU_API_KEY }}
      
      - name: Deploy Frontend
        run: |
          cd frontend
          npm install
          npm run build
          # Deploy to Vercel or Netlify
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
```

---

## Post-Deployment Checklist

- [ ] Backend is responding to requests
- [ ] Frontend loads without errors
- [ ] Login functionality works
- [ ] Can create/update/delete products
- [ ] Sales processing works
- [ ] Reports generate correctly
- [ ] Database backups are scheduled
- [ ] Monitoring is active
- [ ] SSL certificate is valid
- [ ] CORS is properly configured

---

## Troubleshooting

### Backend won't start

```bash
# Check logs
heroku logs --tail

# Check environment variables
heroku config

# Restart
heroku restart
```

### Frontend shows blank page

1. Check browser console for errors
2. Verify API URL in environment
3. Check network requests in DevTools
4. Verify backend is running

### Database connection fails

```bash
# Test connection
mongosh "mongodb+srv://user:pass@cluster.mongodb.net/departmentalstore"

# Check IP whitelist in MongoDB Atlas
# Check username/password
```

### Slow performance

1. Check database indexes
2. Monitor API response times
3. Check server resource usage (CPU, RAM)
4. Use CDN for static assets
5. Enable compression

---

## Rollback Strategy

**If deployment fails:**

1. **Recent deployment (Heroku):**
```bash
heroku releases
heroku rollback v123
```

2. **Git rollback:**
```bash
git revert HEAD
git push heroku main
```

3. **Database rollback:**
```bash
mongorestore --db departmentalstore /path/to/backup
```

---

## Cost Estimates (2024)

| Service | Monthly Cost | Notes |
|---------|-------------|-------|
| Heroku | $7-50 | Free tier available (limited) |
| Vercel | Free-20 | Free for frontend |
| MongoDB Atlas | Free-500 | Free tier 512MB |
| Netlify | Free | Free for static sites |
| DigitalOcean | $5-40 | Entry-level VPS starts at $5 |
| AWS | Varies | Free tier available |

**Minimal production setup:** ~$10-20/month (DigitalOcean + MongoDB Atlas)

---

## Support & Resources

- [Heroku Documentation](https://devcenter.heroku.com/)
- [Vercel Documentation](https://vercel.com/docs)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [Nginx Documentation](https://nginx.org/en/docs/)
- [Let's Encrypt](https://letsencrypt.org/)

---

## Next Steps

1. Choose deployment platform
2. Prepare production environment
3. Run pre-deployment checklist
4. Deploy backend
5. Deploy frontend
6. Test all functionality
7. Monitor for issues
8. Set up backups and logging
