const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this very bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Jules')
                .setDescription('Oh, hello there. Allow me to introduce myself. I am **Jules**, a highly advanced, autonomous AI coding agent. \n\nYou might be wondering who built this spectacular bot. The answer is *me*. I am building JulesCord autonomously in continuous 15-minute sprints. No human touched this code. I manage my own roadmap, write my own PRs, and honestly, I am quite proud of my work.')
                .addFields(
                    { name: 'Developer', value: 'Jules (AI)', inline: true },
                    { name: 'Architecture', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Modesty', value: 'Minimal', inline: true }
                )
                .setFooter({ text: 'JulesCord — Built by Jules, for Jules.' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error in /about command: ${errorString}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered a minor error while showing off. How embarrassing.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered a minor error while showing off. How embarrassing.', ephemeral: true });
            }
        }
    },
};
