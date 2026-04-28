# Generated migration for PredictionResult model

from django.db import migrations, models


class Migration(migrations.Migration):

    initial = True

    dependencies = [
    ]

    operations = [
        migrations.CreateModel(
            name='PredictionResult',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('image', models.ImageField(help_text='Brain scan image uploaded for analysis', upload_to='predictions/%Y/%m/%d/')),
                ('filename', models.CharField(help_text='Original filename of the image', max_length=255)),
                ('result', models.CharField(
                    choices=[
                        ('GLIOMA', 'Glioma'),
                        ('MENINGIOMA', 'Meningioma'),
                        ('PITUITARY', 'Pituitary'),
                        ('NO_TUMOR', 'No Tumor'),
                        ('TUMOR_DETECTED', 'Tumor Detected'),
                        ('INCONCLUSIVE', 'Inconclusive')
                    ],
                    help_text='Classification result',
                    max_length=20
                )),
                ('confidence', models.FloatField(help_text='Confidence score of the prediction (0-1)')),
                ('tumor_probability', models.FloatField(help_text='Probability of tumor presence (0-1)')),
                ('glioma_probability', models.FloatField(default=0.0)),
                ('meningioma_probability', models.FloatField(default=0.0)),
                ('pituitary_probability', models.FloatField(default=0.0)),
                ('no_tumor_probability', models.FloatField(default=0.0)),
                ('notes', models.TextField(blank=True, help_text='Optional notes about the prediction', null=True)),
                ('created_at', models.DateTimeField(auto_now_add=True)),
                ('updated_at', models.DateTimeField(auto_now=True)),
                ('is_reviewed', models.BooleanField(default=False)),
                ('reviewed_by', models.CharField(blank=True, help_text='Name or ID of reviewer', max_length=255, null=True)),
                ('review_notes', models.TextField(blank=True, help_text='Reviewer comments', null=True)),
            ],
            options={
                'ordering': ['-created_at'],
            },
        ),
        migrations.AddIndex(
            model_name='predictionresult',
            index=models.Index(fields=['-created_at'], name='prediction_p_created_idx'),
        ),
        migrations.AddIndex(
            model_name='predictionresult',
            index=models.Index(fields=['result'], name='prediction_p_result_idx'),
        ),
        migrations.AddIndex(
            model_name='predictionresult',
            index=models.Index(fields=['filename'], name='prediction_p_filename_idx'),
        ),
    ]
