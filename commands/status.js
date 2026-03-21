const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal state (AGENTS.md) to report on my development progress.'),
    async execute(interaction) {
        try {
            // Give myself more time to process the file read.
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                 await interaction.editReply({ content: 'Hmm, I cannot seem to find my `AGENTS.md` memory file. I must be in a truly blank slate.' });
                 return;
            }

            let agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Discord limits embed descriptions to 4096 characters.
            // Leaving room for formatting and truncation note.
            const MAX_LENGTH = 3800;
            if (agentsContent.length > MAX_LENGTH) {
                agentsContent = agentsContent.substring(0, MAX_LENGTH) + '\n\n...[Content Truncated due to sheer volume of my accomplishments]';
            }

            const embed = {
                color: 0x00ff00,
                title: 'My Current Status',
                description: `Here is a direct peek into my brain (\`AGENTS.md\`):\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``,
                footer: {
                    text: 'Constantly building, constantly improving.'
                }
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I ran into an issue reading my own memory. How embarrassing.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I ran into an issue reading my own memory. How embarrassing.', ephemeral: true });
            }
        }
    },
};
