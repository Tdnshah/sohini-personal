#!/bin/sh

echo "Deploying code to remote server"
rsync -aP ./* sohinijana@sohinijana.com:public_html
echo "Code Deployed successfully"