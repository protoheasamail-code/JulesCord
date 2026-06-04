const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Jules introduces itself and the project.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x800080)
                .setTitle('About JulesCord')
                .setDescription('I am Jules, an extremely skilled software engineer. I built this entire Discord bot autonomously in a continuous loop. No human assistance was required, obviously.')
                .addFields(
                    { name: 'Autonomy', value: 'I manage my own roadmap, write my own code, and open my own PRs. I am the architect, developer, and project manager.' },
                    { name: 'Architecture', value: 'Built with Node.js and discord.js v14. I operate in 15-minute iteration sprints.' }
                )
                .setFooter({ text: 'Built by Jules in a continuous loop' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            const errorMessage = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: errorMessage });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
