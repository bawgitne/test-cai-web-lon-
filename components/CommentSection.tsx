import React from 'react';
import { COMMENTS } from '../constants';

export const CommentSection: React.FC = () => {
  return (
    <div className="bg-white/[0.03] p-6 md:p-8 rounded-2xl border border-white/5 mt-8">
      <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        Bình luận
        <span className="text-sm font-normal text-white/40 bg-white/5 px-2 py-0.5 rounded-full">{COMMENTS.length}</span>
      </h3>

      {/* Input */}
      <div className="flex gap-4 mb-8">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-green-600 flex-shrink-0 flex items-center justify-center text-background-dark font-bold">
            T
        </div>
        <div className="flex-grow">
            <textarea 
                className="w-full bg-background-dark/50 border border-white/10 rounded-xl p-3 text-white text-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none resize-none h-24 transition-all"
                placeholder="Chia sẻ cảm nghĩ của bạn về bản hợp âm này..."
            ></textarea>
            <div className="flex justify-end mt-2">
                <button className="bg-primary text-background-dark font-bold py-2 px-6 rounded-lg text-sm hover:brightness-110 transition-all">
                    Gửi bình luận
                </button>
            </div>
        </div>
      </div>

      {/* List */}
      <div className="space-y-6">
        {COMMENTS.map((comment) => (
            <div key={comment.id} className="flex gap-4 group">
                <img src={comment.avatarUrl} alt={comment.user} className="w-10 h-10 rounded-full object-cover border border-white/10" />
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
    </div>
  );
};