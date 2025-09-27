import React, { useState, useCallback } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  User, 
  Bell, 
  Eye, 
  Shield, 
  Palette, 
  Download,
  Trash2,
  Save,
  Camera,
  Key
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface SettingsPageProps {
  onBack: () => void;
  user: any;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export function SettingsPage({ onBack, user, darkMode, onToggleDarkMode }: SettingsPageProps) {
  const [settings, setSettings] = useState({
    // Profile
    name: user?.name || '',
    email: user?.email || '',
    bio: '',
    
    // Notifications
    emailNotifications: true,
    reportCompletion: true,
    creditAlerts: true,
    weeklyDigest: false,
    marketingEmails: false,
    
    // Display
    theme: darkMode ? 'dark' : 'light',
    distractionFreeMode: false,
    defaultCitationFormat: 'APA',
    resultsPerPage: 20,
    autoSaveNotes: true,
    
    // Privacy
    profileVisibility: 'private',
    analyticsOptOut: false,
    dataRetention: '2-years',
    
    // Reading
    readingSpeed: 250, // words per minute
    fontSize: 'medium',
    lineHeight: 'normal',
    readingMode: 'comfortable'
  });

  const handleSave = useCallback(() => {
    // Save settings logic would go here
    toast.success('Settings saved successfully');
  }, []);

  const handleResetSettings = useCallback(() => {
    // Reset to defaults
    toast.success('Settings reset to defaults');
  }, []);

  const handleDeleteAccount = useCallback(() => {
    // Account deletion logic
    toast.error('Account deletion requested - please check your email');
  }, []);

  const handleExportData = useCallback(() => {
    // Data export logic
    toast.success('Data export started - you will receive an email when ready');
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Button variant="ghost" onClick={onBack}>
              ← Back
            </Button>
            <div>
              <h1 className="text-2xl font-semibold">Settings</h1>
              <p className="text-muted-foreground">
                Manage your account preferences and application settings
              </p>
            </div>
          </div>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="profile" className="gap-2">
              <User size={16} />
              Profile
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell size={16} />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="display" className="gap-2">
              <Palette size={16} />
              Display
            </TabsTrigger>
            <TabsTrigger value="privacy" className="gap-2">
              <Shield size={16} />
              Privacy
            </TabsTrigger>
            <TabsTrigger value="reading" className="gap-2">
              <Eye size={16} />
              Reading
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <Card className="p-6">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-semibold">
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{user?.name || 'User'}</h3>
                    <p className="text-muted-foreground">{user?.email}</p>
                    <Badge variant="outline" className="mt-2">
                      {user?.role === 'admin' ? 'Administrator' : 'User'}
                    </Badge>
                  </div>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Camera size={16} />
                    Change Photo
                  </Button>
                </div>

                <Separator />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={settings.name}
                      onChange={(e) => setSettings(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={settings.email}
                      onChange={(e) => setSettings(prev => ({ ...prev, email: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    placeholder="Tell us about yourself..."
                    value={settings.bio}
                    onChange={(e) => setSettings(prev => ({ ...prev, bio: e.target.value }))}
                    rows={3}
                  />
                </div>

                <div className="flex items-center gap-2 pt-4">
                  <Button onClick={handleSave} className="gap-2">
                    <Save size={16} />
                    Save Changes
                  </Button>
                  <Button variant="outline" className="gap-2">
                    <Key size={16} />
                    Change Password
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card className="p-6">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-4">Email Notifications</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Report Completion</Label>
                        <p className="text-sm text-muted-foreground">Get notified when your research reports are ready</p>
                      </div>
                      <Switch 
                        checked={settings.reportCompletion}
                        onCheckedChange={(checked) => setSettings(prev => ({ ...prev, reportCompletion: checked }))}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Credit Alerts</Label>
                        <p className="text-sm text-muted-foreground">Notifications when your credits are running low</p>
                      </div>
                      <Switch 
                        checked={settings.creditAlerts}
                        onCheckedChange={(checked) => setSettings(prev => ({ ...prev, creditAlerts: checked }))}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Weekly Digest</Label>
                        <p className="text-sm text-muted-foreground">Summary of your research activity and insights</p>
                      </div>
                      <Switch 
                        checked={settings.weeklyDigest}
                        onCheckedChange={(checked) => setSettings(prev => ({ ...prev, weeklyDigest: checked }))}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Marketing Emails</Label>
                        <p className="text-sm text-muted-foreground">Updates about new features and promotions</p>
                      </div>
                      <Switch 
                        checked={settings.marketingEmails}
                        onCheckedChange={(checked) => setSettings(prev => ({ ...prev, marketingEmails: checked }))}
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-3">Notification Frequency</h4>
                  <Select defaultValue="immediate">
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="immediate">Immediate</SelectItem>
                      <SelectItem value="hourly">Hourly Digest</SelectItem>
                      <SelectItem value="daily">Daily Digest</SelectItem>
                      <SelectItem value="weekly">Weekly Digest</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button onClick={handleSave} className="gap-2">
                  <Save size={16} />
                  Save Notification Preferences
                </Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="display" className="space-y-6">
            <Card className="p-6">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-4">Appearance</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Theme</Label>
                      <Select value={settings.theme} onValueChange={(value) => {
                        setSettings(prev => ({ ...prev, theme: value }));
                        if (value === 'dark' && !darkMode) onToggleDarkMode();
                        if (value === 'light' && darkMode) onToggleDarkMode();
                      }}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="light">Light</SelectItem>
                          <SelectItem value="dark">Dark</SelectItem>
                          <SelectItem value="system">System</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Distraction-Free Mode</Label>
                        <p className="text-sm text-muted-foreground">Hide sidebar and unnecessary UI elements while reading</p>
                      </div>
                      <Switch 
                        checked={settings.distractionFreeMode}
                        onCheckedChange={(checked) => setSettings(prev => ({ ...prev, distractionFreeMode: checked }))}
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-3">Research Display</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Default Citation Format</Label>
                      <Select value={settings.defaultCitationFormat} onValueChange={(value) => setSettings(prev => ({ ...prev, defaultCitationFormat: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="APA">APA</SelectItem>
                          <SelectItem value="MLA">MLA</SelectItem>
                          <SelectItem value="IEEE">IEEE</SelectItem>
                          <SelectItem value="Chicago">Chicago</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Results Per Page</Label>
                      <Select value={settings.resultsPerPage.toString()} onValueChange={(value) => setSettings(prev => ({ ...prev, resultsPerPage: parseInt(value) }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="10">10</SelectItem>
                          <SelectItem value="20">20</SelectItem>
                          <SelectItem value="50">50</SelectItem>
                          <SelectItem value="100">100</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Auto-save Notes</Label>
                    <p className="text-sm text-muted-foreground">Automatically save your research notes and annotations</p>
                  </div>
                  <Switch 
                    checked={settings.autoSaveNotes}
                    onCheckedChange={(checked) => setSettings(prev => ({ ...prev, autoSaveNotes: checked }))}
                  />
                </div>

                <Button onClick={handleSave} className="gap-2">
                  <Save size={16} />
                  Save Display Settings
                </Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="privacy" className="space-y-6">
            <Card className="p-6">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-4">Privacy & Security</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Profile Visibility</Label>
                      <Select value={settings.profileVisibility} onValueChange={(value) => setSettings(prev => ({ ...prev, profileVisibility: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="private">Private</SelectItem>
                          <SelectItem value="public">Public</SelectItem>
                          <SelectItem value="colleagues">Colleagues Only</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Data Retention</Label>
                      <Select value={settings.dataRetention} onValueChange={(value) => setSettings(prev => ({ ...prev, dataRetention: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1-year">1 Year</SelectItem>
                          <SelectItem value="2-years">2 Years</SelectItem>
                          <SelectItem value="5-years">5 Years</SelectItem>
                          <SelectItem value="indefinite">Indefinite</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Opt out of Analytics</Label>
                        <p className="text-sm text-muted-foreground">Disable usage analytics and tracking</p>
                      </div>
                      <Switch 
                        checked={settings.analyticsOptOut}
                        onCheckedChange={(checked) => setSettings(prev => ({ ...prev, analyticsOptOut: checked }))}
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-3">Data Management</h4>
                  <div className="space-y-3">
                    <Button variant="outline" onClick={handleExportData} className="gap-2 w-full justify-start">
                      <Download size={16} />
                      Export My Data
                    </Button>
                    <Button variant="outline" onClick={handleResetSettings} className="gap-2 w-full justify-start">
                      <Save size={16} />
                      Reset All Settings
                    </Button>
                  </div>
                </div>

                <Separator />

                <div className="bg-destructive/10 p-4 rounded-lg border border-destructive/20">
                  <h4 className="font-medium mb-2 text-destructive">Danger Zone</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    These actions cannot be undone. Please proceed with caution.
                  </p>
                  <Button variant="destructive" onClick={handleDeleteAccount} className="gap-2">
                    <Trash2 size={16} />
                    Delete Account
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="reading" className="space-y-6">
            <Card className="p-6">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-4">Reading Preferences</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Reading Speed (words per minute)</Label>
                      <div className="flex items-center gap-4">
                        <Input
                          type="number"
                          value={settings.readingSpeed}
                          onChange={(e) => setSettings(prev => ({ ...prev, readingSpeed: parseInt(e.target.value) || 250 }))}
                          min="100"
                          max="1000"
                          className="w-24"
                        />
                        <span className="text-sm text-muted-foreground">
                          Average: 200-300 WPM
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Font Size</Label>
                      <Select value={settings.fontSize} onValueChange={(value) => setSettings(prev => ({ ...prev, fontSize: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="small">Small</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="large">Large</SelectItem>
                          <SelectItem value="extra-large">Extra Large</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Line Height</Label>
                      <Select value={settings.lineHeight} onValueChange={(value) => setSettings(prev => ({ ...prev, lineHeight: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tight">Tight</SelectItem>
                          <SelectItem value="normal">Normal</SelectItem>
                          <SelectItem value="relaxed">Relaxed</SelectItem>
                          <SelectItem value="loose">Loose</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Reading Mode</Label>
                      <Select value={settings.readingMode} onValueChange={(value) => setSettings(prev => ({ ...prev, readingMode: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="comfortable">Comfortable</SelectItem>
                          <SelectItem value="compact">Compact</SelectItem>
                          <SelectItem value="spacious">Spacious</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-3">Reading Experience Preview</h4>
                  <div className={`p-4 border rounded-lg bg-muted/50 ${
                    settings.fontSize === 'small' ? 'text-sm' :
                    settings.fontSize === 'large' ? 'text-lg' :
                    settings.fontSize === 'extra-large' ? 'text-xl' : 'text-base'
                  } ${
                    settings.lineHeight === 'tight' ? 'leading-tight' :
                    settings.lineHeight === 'relaxed' ? 'leading-relaxed' :
                    settings.lineHeight === 'loose' ? 'leading-loose' : 'leading-normal'
                  }`}>
                    <p>
                      This is a preview of how your research content will appear with your current reading settings. 
                      Adjust the font size, line height, and reading mode to optimize your reading experience.
                    </p>
                  </div>
                </div>

                <Button onClick={handleSave} className="gap-2">
                  <Save size={16} />
                  Save Reading Preferences
                </Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}