import React from 'react';
import { COMMENTS } from '../../constants/constants';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Textarea } from '../ui/Textarea';
import { Button } from '../ui/Button';
import { Avatar } from '../ui/Avatar';

export const CommentSection: React.FC = () => {
    return (
        <Card className="p-6 md:p-8 mt-8">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                Bình luận
                <Badge variant="default" className="font-normal">{COMMENTS.length}</Badge>
            </h3>

            {/* Input */}
            <div className="flex gap-4 mb-8">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-green-600 flex-shrink-0 flex items-center justify-center text-background-dark font-bold">
                    T
                </div>
                <div className="flex-grow">
                    <Textarea
                        className="h-24"
                        placeholder="Chia sẻ cảm nghĩ của bạn về bản hợp âm này..."
                    />
                    <div className="flex justify-end mt-2">
                        <Button variant="primary" size="sm" className="px-6 rounded-lg">
                            Gửi bình luận
                        </Button>
                    </div>
                </div>
            </div>

            {/* List */}
            <div className="space-y-6">
                {COMMENTS.map((comment) => (
                    <div key={comment.id} className="flex gap-4 group">
                        <Avatar src={comment.avatarUrl} alt={comment.user} size="md" className="border-white/10" />
                        <div className="flex-grow">
                            <div className="flex items-baseline gap-2 mb-1">
                                <span className="font-bold text-white text-sm group-hover:text-primary transition-colors cursor-pointer">{comment.user}</span>
                                <span className="text-xs text-white/40">{comment.timeAgo}</span>
                            </div>
                            <p className="text-white/80 text-sm leading-relaxed bg-white/5 p-3 rounded-r-xl rounded-bl-xl inline-block">
                                {comment.content}
                            </p>
                            <div className="flex items-center gap-4 mt-2 ml-1">
                                <button className="text-xs text-white/40 hover:text-primary flex items-center gap-1 transition-colors">
                                    <span className="material-icons-sharp text-sm">thumb_up</span>
                                    {comment.likes}
                                </button>
                                <button className="text-xs text-white/40 hover:text-white transition-colors">
                                    Phản hồi
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
};