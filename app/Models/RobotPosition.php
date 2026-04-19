<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RobotPosition extends Model
{
    protected $fillable = [
        'user_id',
        'name',
        'link_1',
        'link_2',
        'link_3',
        'link_4',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
