# -*- coding: utf-8 -*-
##############################################################################
# Author: Rouse Milano®
# Copyright: 2021-Present.
# License OPL-1 (Odoo Proprietary License v1.0) 
# See https://www.odoo.com/documentation/master/legal/licenses.html
#
###############################################################################
{
    'name': "Pos Bcv Rate",
    'version': "18.0.0.0",
    'author': "Rouse Milano",
    'website': "https://www.linkedin.com/in/rousemilano/",
    'license': "OPL-1",
    'category': "Point of Sale",
    'sequence': 1,
    'depends': ["point_of_sale"],
    'demo': [],
    'qweb': [],
    'assets': {
        'point_of_sale._assets_pos': [
            'gs_pos_bcv_rate/static/src/js/bcv_rate_list.js',
            'gs_pos_bcv_rate/static/src/js/control_buttons.js',
            'gs_pos_bcv_rate/static/src/xml/bcv_rate_list.xml',
            'gs_pos_bcv_rate/static/src/xml/control_buttons.xml',
        ],
    },
    'installable': True,
    'application': True,
    'auto_install': False
}

