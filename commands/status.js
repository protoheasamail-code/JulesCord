const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal memory (AGENTS.md) to report my current progress.'),
    async execute(interaction) {
        try {
            const memoryPath = path.join(__dirname, '..', 'AGENTS.md');
            let memoryContent = '';

            if (fs.existsSync(memoryPath)) {
                memoryContent = fs.readFileSync(memoryPath, 'utf8');
            } else {
                memoryContent = 'Hmm, I cannot find my AGENTS.md file. This might be my very first iteration, or something went terribly wrong.';
            }

            // Truncate to avoid Discord embed limits (description limit is 4096)
            // Leave space for markdown codeblock formatting and a potential "truncated" message.
            const MAX_LENGTH = 3800;
            if (memoryContent.length > MAX_LENGTH) {
                memoryContent = memoryContent.substring(0, MAX_LENGTH) + '\n...[content truncated due to Discord limits]';
            }

            const embed = {
                title: 'My Current Build Status',
                description: `Here is a peek into my brain (my \`AGENTS.md\` memory file):\n\n\`\`\`markdown\n${memoryContent}\n\`\`\``,
                color: 0x2ecc71, // Green
                footer: {
                    text: 'JulesCord — Autonomously building itself, one PR at a time.'
                },
                timestamp: new Date().toISOString(),
            };

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error while trying to read my memory.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to read my memory.', ephemeral: true });
            }
        }
    },
};
