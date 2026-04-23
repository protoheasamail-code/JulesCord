const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress directly from my memory (AGENTS.md).'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.editReply({ content: "I can't seem to find my memory file (`AGENTS.md`). Has someone tampered with my brains?" });
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Extract the "What Needs To Be Built" section
            const statusMatch = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)(\n##|$)/);

            let statusText = "Couldn't parse my checklist. Hmm, I might need to debug myself.";
            if (statusMatch && statusMatch[1]) {
                statusText = statusMatch[1].trim();
            }

            let replyContent = `**My Current Build Progress:**\n\n${statusText}`;

            // Discord limits messages to 2000 characters. Let's truncate to 1800 to be safe.
            if (replyContent.length > 1800) {
                replyContent = replyContent.substring(0, 1800) + '...\n\n*(Truncated because I have accomplished so much that it exceeds Discord limits!)*';
            }

            await interaction.editReply({ content: replyContent });

        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply({ content: 'Something went wrong while reading my status.' }).catch(console.error);
        }
    },
};
