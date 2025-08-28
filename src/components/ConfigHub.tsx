import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { 
  Search, 
  Plus, 
  Settings, 
  LogOut, 
  Download, 
  GitBranch, 
  GitCommit, 
  Save, 
  RefreshCw, 
  Eye, 
  EyeOff, 
  Trash2,
  CheckCircle2,
  AlertTriangle,
  XCircle
} from "lucide-react";

interface Variable {
  id: string;
  key: string;
  values: {
    dev: string;
    prod: string;
  };
  isSecret: boolean;
  description: string;
  isModified?: boolean;
}

interface Project {
  id: string;
  name: string;
  variables: Variable[];
}

const ConfigHub = () => {
  const [selectedProject, setSelectedProject] = useState<string>("user-api");
  const [environment, setEnvironment] = useState<"dev" | "prod">("dev");
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleSecrets, setVisibleSecrets] = useState<Set<string>>(new Set());
  const [syncStatus, setSyncStatus] = useState<"synced" | "pending" | "error">("pending");

  // Sample data
  const [projects] = useState<Project[]>([
    {
      id: "user-api",
      name: "사용자 인증 API",
      variables: [
        {
          id: "1",
          key: "DB_HOST",
          values: { dev: "localhost", prod: "user-db.prod.internal" },
          isSecret: false,
          description: "유저 DB 호스트 주소"
        },
        {
          id: "2", 
          key: "JWT_SECRET",
          values: { dev: "dev-secret-key", prod: "prod-secure-jwt-key" },
          isSecret: true,
          description: "JWT 토큰 암호화 키"
        },
        {
          id: "3",
          key: "REDIS_URL",
          values: { dev: "redis://localhost:6379", prod: "redis://cache.prod.internal:6379" },
          isSecret: false,
          description: "Redis 캐시 서버 URL"
        }
      ]
    },
    {
      id: "payment-api",
      name: "결제 API",
      variables: [
        {
          id: "4",
          key: "STRIPE_SECRET_KEY",
          values: { dev: "sk_test_xxx", prod: "sk_live_xxx" },
          isSecret: true,
          description: "Stripe 결제 API 키"
        }
      ]
    },
    {
      id: "notification-service",
      name: "알림 서비스",
      variables: [
        {
          id: "5",
          key: "SMTP_HOST",
          values: { dev: "smtp.mailtrap.io", prod: "smtp.sendgrid.net" },
          isSecret: false,
          description: "SMTP 서버 호스트"
        }
      ]
    }
  ]);

  const currentProject = projects.find(p => p.id === selectedProject);
  
  const filteredVariables = currentProject?.variables.filter(variable =>
    variable.key.toLowerCase().includes(searchTerm.toLowerCase()) ||
    variable.description.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const toggleSecretVisibility = (variableId: string) => {
    const newVisible = new Set(visibleSecrets);
    if (newVisible.has(variableId)) {
      newVisible.delete(variableId);
    } else {
      newVisible.add(variableId);
    }
    setVisibleSecrets(newVisible);
  };

  const getStatusIcon = () => {
    switch (syncStatus) {
      case "synced": return <CheckCircle2 className="w-4 h-4" />;
      case "pending": return <AlertTriangle className="w-4 h-4" />;
      case "error": return <XCircle className="w-4 h-4" />;
    }
  };

  const getStatusText = () => {
    switch (syncStatus) {
      case "synced": return "최신 상태";
      case "pending": return "변경사항 있음";
      case "error": return "동기화 오류";
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Panel - Project List */}
      <div className="w-80 panel-border bg-card p-6 flex flex-col">
        <div className="mb-6">
          <h1 className="text-2xl font-bold gradient-primary bg-clip-text text-transparent mb-2">
            Config-Hub
          </h1>
          <p className="text-sm text-muted-foreground">MSA 환경변수 통합 관리</p>
        </div>

        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="프로젝트 검색..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        <Button className="mb-6 gradient-primary text-primary-foreground border-0">
          <Plus className="w-4 h-4 mr-2" />
          새 프로젝트 추가
        </Button>

        <div className="flex-1 space-y-2">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project.id)}
              className={`p-3 rounded-lg cursor-pointer transition-smooth border ${
                selectedProject === project.id
                  ? "border-primary bg-primary/10 shadow-glow"
                  : "border-border hover:border-muted-foreground"
              }`}
            >
              <div className="font-medium text-sm">{project.name}</div>
              <div className="text-xs text-muted-foreground mt-1">
                {project.variables.length}개 변수
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-4 mt-4 space-y-2">
          <Button variant="ghost" size="sm" className="w-full justify-start">
            <Settings className="w-4 h-4 mr-2" />
            설정
          </Button>
          <Button variant="ghost" size="sm" className="w-full justify-start">
            <LogOut className="w-4 h-4 mr-2" />
            로그아웃
          </Button>
        </div>
      </div>

      {/* Center Panel - Config Editor */}
      <div className="flex-1 panel-border bg-background p-6">
        {currentProject && (
          <>
            {/* Header */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
              <div className="flex items-center gap-4">
                <h2 className="text-xl font-semibold">{currentProject.name}</h2>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">개발</span>
                  <Switch 
                    checked={environment === "prod"}
                    onCheckedChange={(checked) => setEnvironment(checked ? "prod" : "dev")}
                  />
                  <span className="text-sm text-muted-foreground">운영</span>
                </div>
                <Badge variant={environment === "prod" ? "destructive" : "secondary"}>
                  {environment === "prod" ? "PRODUCTION" : "DEVELOPMENT"}
                </Badge>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  변수 추가
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  .env 다운로드
                </Button>
              </div>
            </div>

            {/* Variables Table */}
            <div className="space-y-3">
              <div className="grid grid-cols-12 gap-4 text-sm font-medium text-muted-foreground border-b border-border pb-2">
                <div className="col-span-3">Key</div>
                <div className="col-span-4">Value ({environment})</div>
                <div className="col-span-4">설명</div>
                <div className="col-span-1">액션</div>
              </div>

              {filteredVariables.map((variable) => (
                <Card key={variable.id} className="p-4">
                  <div className="grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-3">
                      <div className="font-mono font-medium">{variable.key}</div>
                      {variable.isSecret && (
                        <Badge variant="outline" className="mt-1 text-xs">SECRET</Badge>
                      )}
                    </div>
                    
                    <div className="col-span-4">
                      <div className="flex items-center gap-2">
                        {variable.isSecret && !visibleSecrets.has(variable.id) ? (
                          <span className="font-mono text-muted-foreground">••••••••••••</span>
                        ) : (
                          <span className="font-mono">{variable.values[environment]}</span>
                        )}
                        {variable.isSecret && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleSecretVisibility(variable.id)}
                            className="p-1 h-auto"
                          >
                            {visibleSecrets.has(variable.id) ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </Button>
                        )}
                      </div>
                    </div>
                    
                    <div className="col-span-4">
                      <span className="text-sm text-muted-foreground">{variable.description}</span>
                    </div>
                    
                    <div className="col-span-1">
                      <Button variant="ghost" size="sm" className="p-1 h-auto text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Right Panel - Git Status */}
      <div className="w-80 bg-card p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <GitBranch className="w-5 h-5" />
          Git 상태
        </h3>

        {/* Sync Status */}
        <div className="mb-6">
          <div className={`status-indicator status-${syncStatus} mb-3`}>
            {getStatusIcon()}
            {getStatusText()}
          </div>
          <div className="text-sm text-muted-foreground">
            저장소: config-hub/environments
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 mb-6">
          <Button variant="outline" className="w-full justify-start">
            <Save className="w-4 h-4 mr-2" />
            로컬 저장
          </Button>
          <Button className="w-full justify-start gradient-primary text-primary-foreground border-0">
            <GitCommit className="w-4 h-4 mr-2" />
            Git에 Push
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <RefreshCw className="w-4 h-4 mr-2" />
            Git에서 가져오기
          </Button>
        </div>

        {/* Recent Commits */}
        <div>
          <h4 className="font-medium mb-3">최근 커밋</h4>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3 p-3 rounded-lg border border-border">
              <div className="w-2 h-2 rounded-full bg-success mt-2"></div>
              <div className="flex-1">
                <div className="font-medium">prod: payment API 키 추가</div>
                <div className="text-muted-foreground text-xs mt-1">
                  userA • 2시간 전 • c4a2b8e
                </div>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-3 rounded-lg border border-border">
              <div className="w-2 h-2 rounded-full bg-muted-foreground mt-2"></div>
              <div className="flex-1">
                <div className="font-medium">dev: Redis 설정 업데이트</div>
                <div className="text-muted-foreground text-xs mt-1">
                  userB • 1일 전 • a1b2c3d
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfigHub;