# -*- coding:utf-8 -*-
from odoo import api, models 


class PosSession(models.Model):

    @api.model
    def _load_pos_data_models(self, config_id):
        data = super(PosSession, self)._load_pos_data_models(config_id)
        data.append('res.currency')
        return data