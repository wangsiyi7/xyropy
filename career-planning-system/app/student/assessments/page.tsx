import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Brain, Heart, Lightbulb, TrendingUp, Star, CheckCircle, Clock } from 'lucide-react';

export default function AssessmentsPage() {
  const assessments = [
    {
      id: 1,
      name: '霍兰德职业兴趣测评',
      description: '探索您的职业兴趣类型（现实型、研究型、艺术型等）',
      icon: Heart,
      duration: '15-20分钟',
      status: 'completed',
      score: 85,
      completedDate: '2024-10-15',
    },
    {
      id: 2,
      name: 'MBTI性格测试',
      description: '了解您的性格类型，帮助职业定位',
      icon: Brain,
      duration: '10-15分钟',
      status: 'in_progress',
      progress: 60,
    },
    {
      id: 3,
      name: '多元智能测评',
      description: '评估语言、数理、空间等8种智能',
      icon: Lightbulb,
      duration: '20-25分钟',
      status: 'not_started',
    },
    {
      id: 4,
      name: '学科能力测评',
      description: '全面评估各学科的学习能力和潜力',
      icon: TrendingUp,
      duration: '30-40分钟',
      status: 'not_started',
    },
    {
      id: 5,
      name: '职业价值观测评',
      description: '了解您最看重的职业价值（收入、稳定、成就等）',
      icon: Star,
      duration: '10-15分钟',
      status: 'not_started',
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="success">已完成</Badge>;
      case 'in_progress':
        return <Badge variant="warning">进行中</Badge>;
      default:
        return <Badge variant="outline">未开始</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'in_progress':
        return <Clock className="h-5 w-5 text-yellow-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">测评中心</h1>
        <p className="text-gray-600">通过科学测评，全面了解自己的兴趣、性格与能力</p>
      </div>

      {/* 测评进度概览 */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>测评进度</CardTitle>
          <CardDescription>已完成 1/5 项测评</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 rounded-full" style={{ width: '20%' }} />
              </div>
            </div>
            <span className="text-sm font-medium text-gray-700">20%</span>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            完成所有测评后，系统将生成完整的个人画像和职业规划报告
          </p>
        </CardContent>
      </Card>

      {/* 测评列表 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {assessments.map((assessment) => {
          const Icon = assessment.icon;
          return (
            <Card key={assessment.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{assessment.name}</CardTitle>
                      <CardDescription className="mt-1">
                        {assessment.description}
                      </CardDescription>
                    </div>
                  </div>
                  {getStatusIcon(assessment.status)}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">预计时长：{assessment.duration}</span>
                    {getStatusBadge(assessment.status)}
                  </div>

                  {assessment.status === 'completed' && (
                    <div className="p-3 bg-green-50 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-green-900">
                          完成日期：{assessment.completedDate}
                        </span>
                        <span className="text-sm font-bold text-green-700">
                          得分：{assessment.score}
                        </span>
                      </div>
                    </div>
                  )}

                  {assessment.status === 'in_progress' && (
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">已完成</span>
                        <span className="font-medium">{assessment.progress}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-yellow-500 rounded-full"
                          style={{ width: `${assessment.progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2">
                    {assessment.status === 'completed' ? (
                      <>
                        <Button className="flex-1" variant="outline">
                          查看报告
                        </Button>
                        <Button className="flex-1">重新测评</Button>
                      </>
                    ) : assessment.status === 'in_progress' ? (
                      <Button className="w-full">继续测评</Button>
                    ) : (
                      <Button className="w-full">开始测评</Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* 温馨提示 */}
      <Card className="mt-6 border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="text-blue-900">温馨提示</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-blue-800 space-y-2">
          <p>• 建议在安静的环境下完成测评，确保测评结果的准确性</p>
              <p>• 请根据真实情况作答，不要过度思考或猜测&ldquo;标准答案&rdquo;</p>
          <p>• 所有测评数据将严格保密，仅用于生成您的个人报告</p>
          <p>• 如有疑问，可联系班主任或生涯规划教师获取帮助</p>
        </CardContent>
      </Card>
    </div>
  );
}
