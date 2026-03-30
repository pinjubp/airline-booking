<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AffiliateLink extends Model
{
    protected $fillable = ['partner_name', 'route', 'url', 'clicks'];
}
